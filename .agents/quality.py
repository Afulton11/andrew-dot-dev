# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "tree-sitter-language-pack<2",
#   "crapper @ git+https://github.com/unclebob/crapper@fdd0c01387e4211c74b23c2cdd11c06d90883838",
#   "dryer @ git+https://github.com/unclebob/dryer@ad371d460854b937039410d2c3889a4da94a753a",
#   "mutator @ git+https://github.com/unclebob/mutator@264dc965fa79b60942018143e7e323b517635a69",
# ]
# ///
"""Run the pinned UB Mode tools without installing them in the web app."""

import argparse
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

from crapper import analyze, coverage, discover, metrics, report
from dryer import report as duplicates, scan

ROOT = Path(__file__).resolve().parents[1]
REPORTS = ROOT / ".metrics"


def check():
    subprocess.run(["npm", "run", "coverage"], cwd=ROOT, check=True)
    files = discover.iter_source_files([ROOT / "lib"])
    lcov = coverage.parse_lcov((ROOT / "coverage/lcov.info").read_text())
    scores = analyze.analyze_files(files, ROOT, coverage.CoverageBundle(lcov=lcov, root=ROOT))
    if not any(entry.coverage for entry in scores):
        sys.exit("No coverage matched lib/. Check coverage/lcov.info.")
    metrics.write_metrics(scores, ROOT)
    print(report.format_report(scores))

    files += discover.iter_source_files([ROOT / "app"])
    forms, warnings = scan.scan_files(files, ROOT, min_lines=4, min_nodes=20)
    if warnings:
        sys.exit("\n".join(warnings))
    pairs = scan.find_duplicates(forms, threshold=0.8)
    duplicates.write_metrics(pairs, ROOT)
    print(duplicates.format_text(pairs))
    if any(entry.crap >= 10 for entry in scores):
        sys.exit("Keep each CRAP score below 10.")
    if pairs:
        sys.exit("Resolve duplicate candidates at similarity 0.8 or higher.")


def mutate(work):
    shutil.copytree(ROOT / "tests", work / "tests")
    for name in ("package.json", "tsconfig.json"):
        shutil.copy(ROOT / name, work)
    (work / "node_modules").symlink_to(ROOT / "node_modules", target_is_directory=True)
    # Test every site, even when a previous coverage report missed it.
    result = subprocess.run(
        [sys.executable, "-m", "mutator", "--no-coverage", "--max-workers", "2", "lib"],
        cwd=work,
    )
    snapshots = work / ".metrics/mutate"
    if snapshots.exists():
        shutil.copytree(snapshots, REPORTS / "mutate", dirs_exist_ok=True)
    sys.exit(result.returncode)


def uml(work):
    # A single source root lets the viewer follow relative imports across folders.
    if not shutil.which("clojure"):
        sys.exit("UML Viewer needs the Clojure CLI and Java 21+. See docs/agent-tools.md.")
    tools = ROOT / ".agents"
    command = ["clojure", "-Srepro", "-Sdeps", tools / "uml.edn", "-M", tools / "diagram.clj", ROOT]
    subprocess.run(command, cwd=work, check=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=("check", "mutate", "uml"), default="check", nargs="?")
    action = parser.parse_args().action
    if action == "check":
        sys.exit(check())
    REPORTS.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="andrew-dot-dev-") as directory:
        work = Path(directory)
        for folder in ("app", "lib"):
            shutil.copytree(ROOT / folder, work / folder)
        if action == "mutate":
            mutate(work)
        else:
            uml(work)
