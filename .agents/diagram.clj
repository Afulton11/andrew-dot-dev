(require '[clojure.java.io :as io]
         '[clojure.pprint :as pprint]
         '[uml-viewer.application.ir-generator :as ir]
         '[uml-viewer.application.overlay :as overlay]
         '[uml-viewer.typescript-language.graph-typescript :as ts])

(let [root (first *command-line-args*)
      policy {:title "andrewfulton.dev" :src "." :prefix "" :hierarchical true
              :order [:app :lib] :foreign [:next :react]}
      graph (ir/document ts/impl policy)
      diagram (overlay/apply-metrics graph (overlay/load-metrics root))
      output (io/file root ".metrics/site.edn")]
  (spit output (with-out-str (pprint/pprint diagram)))
  (println "Wrote" (.getPath output)))
