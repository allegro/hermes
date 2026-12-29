window.BENCHMARK_DATA = {
  "lastUpdate": 1798541947647,
  "repoUrl": "https://github.com/allegro/hermes",
  "entries": {
    "Hermes Benchmark": [
      {
        "commit": {
          "author": {
            "email": "maciej.sabat@allegro.com",
            "name": "Maciej Sabat",
            "username": "maciejsabat-allegro"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cafe1f22691bc275090dfbb3297c0b1b337b2116",
          "message": "Fix GH pages (#2029)\n\n* Fix GH pages\n\n* gh pages fix\n\n* gh pages fix",
          "timestamp": "2026-03-06T08:11:40+01:00",
          "tree_id": "b4ea11b48ca29e5a7246666fd5def1523ed358f1",
          "url": "https://github.com/allegro/hermes/commit/cafe1f22691bc275090dfbb3297c0b1b337b2116"
        },
        "date": 1772781559089,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.238354092838491,
            "range": "0.08791441881520665",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 204426088.99525166,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.875180858565013,
            "range": "0.3875145426990041",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 155593350.62375477,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7092.142233016409,
            "range": "206.3708912304574",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67874.4033717908,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt)",
            "value": 323745.1986697307,
            "range": "17758.88412007924",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt) - gc.alloc.rate.norm",
            "value": 9104.10897302917,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt)",
            "value": 334105.6391537325,
            "range": "24656.266918806763",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt) - gc.alloc.rate.norm",
            "value": 9160.1067643107,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.29517912170936567,
            "range": "0.004101162008235535",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 68333.20999765977,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michal.dabrowski@allegro.com",
            "name": "Michał Dąbrowski",
            "username": "michaldabrowski"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "407f71bbbf30f45a0525a15e59c304104c6260ba",
          "message": "Stabilize integration-tests (#2028)",
          "timestamp": "2026-03-06T11:19:51+01:00",
          "tree_id": "22ae599e5e923ec267f75c1ed6ffe490ae8b606a",
          "url": "https://github.com/allegro/hermes/commit/407f71bbbf30f45a0525a15e59c304104c6260ba"
        },
        "date": 1772792848719,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.235476404489572,
            "range": "0.08107392417507435",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 205992680.0037987,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.989959282147894,
            "range": "0.286163162868545",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 154154949.36398467,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7001.948097996337,
            "range": "190.6467519327822",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 68186.48719994166,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt)",
            "value": 324490.6868936546,
            "range": "15493.36570201202",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt) - gc.alloc.rate.norm",
            "value": 9104.109777322019,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt)",
            "value": 313681.2007043488,
            "range": "19826.387935018425",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt) - gc.alloc.rate.norm",
            "value": 9160.096762343828,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.2875539314680115,
            "range": "0.005005826528567361",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 68148.56371612473,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "144275833+MikitaBychkou@users.noreply.github.com",
            "name": "Mikita",
            "username": "MikitaBychkou"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad89582251c23c442bb888302c983684fa01a781",
          "message": "Update default topic retention from 7 to 2 days (#2030)\n\n* Update retention on topics\n\n* Fix retention time tests",
          "timestamp": "2026-03-13T14:12:58+01:00",
          "tree_id": "80e62a546c031c7c6bca428a33b4514b6affb8fa",
          "url": "https://github.com/allegro/hermes/commit/ad89582251c23c442bb888302c983684fa01a781"
        },
        "date": 1773408038669,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.221290542426636,
            "range": "0.09442141732546326",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 206685200.28869894,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.856737775984282,
            "range": "0.4395612034906648",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 156956841.9816092,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6638.675229160144,
            "range": "175.9278464805516",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 68154.9498271794,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt)",
            "value": 327812.84633240005,
            "range": "18612.02449643485",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt) - gc.alloc.rate.norm",
            "value": 9104.110731110102,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt)",
            "value": 324833.8270972275,
            "range": "18159.121297486796",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt) - gc.alloc.rate.norm",
            "value": 9160.105335827557,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.3075062089559896,
            "range": "0.00612011288403657",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 68197.28071859805,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "87751153+adamallegro@users.noreply.github.com",
            "name": "Adam Szorcz",
            "username": "adamallegro"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fce73288ee3b409449fe79af05dc8d49b793c50a",
          "message": "Recreate BigQuery SW API Writer every time when the schema of table changes (#2031)\n\n* TANGO-2997 : Basic functionality which should work\n\n* TANGO-2997 : Logging\n\n* TANGO-2997 : Fixed types\n\n* TANGO-2997 : Removed unnecessary buggy line\n\n* TANGO-2997 : Restarting the client - taking the counter into consideration\n\n* TANGO-2997 : Refactor and unique way of handling errors in all outs\n\n* TANGO-2997 : task related logging\n\n* TANGO-2997 : Removed task-related logging and method rename\n\n* TANGO-2997 : Time based decision if release all clients\n\n* TANGO-2997 : Added custom exception\n\n* TANGO-2997 : Added passing the exception\n\n* TANGO-2997 : Reformatted\n\n* TANGO-2997 : Reformatted\n\n* TANGO-2997 : Changed condition\n\n* TANGO-2997 : Reset instead of Remove\n\n* TANGO-2997 : Fixes after review\n\n* TANGO-2997 : Minor commontes and format changes\n\n* Potential fix for pull request finding\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>\n\n* Apply suggestions from code review\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>\n\n* Potential fix for pull request finding\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>\n\n* Potential fix for pull request finding\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>\n\n* Potential fix for pull request finding\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>\n\n* Potential fix for pull request finding\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>\n\n* TANGO-2997 : Removed unused class and its test\n\n* TANGO-2997 : Brought back Exception catching\n\n---------\n\nCo-authored-by: Copilot Autofix powered by AI <175728472+Copilot@users.noreply.github.com>",
          "timestamp": "2026-03-19T14:04:10+01:00",
          "tree_id": "f05ddedcb995e062b6c62edafc73c23d3b581917",
          "url": "https://github.com/allegro/hermes/commit/fce73288ee3b409449fe79af05dc8d49b793c50a"
        },
        "date": 1773925910428,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.5057193077968085,
            "range": "0.70379077876038",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 197337577.99782935,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.058996657214564,
            "range": "0.019468239304703587",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 151598895.6888889,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6869.890346850465,
            "range": "213.0541221876069",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 68227.50407521785,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt)",
            "value": 317032.29718957475,
            "range": "24038.30795625677",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt) - gc.alloc.rate.norm",
            "value": 9104.10598783432,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt)",
            "value": 325061.55741757085,
            "range": "20582.557790469335",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt) - gc.alloc.rate.norm",
            "value": 9160.105198370848,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.2928782918441651,
            "range": "0.004647340008881686",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 68141.80194818527,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michal.dabrowski@allegro.com",
            "name": "Michał Dąbrowski",
            "username": "michaldabrowski"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "68d907221b203f9b1a63acbdd594cc111fd34ca9",
          "message": "Update kafka client to 3.9.2 (#2027)",
          "timestamp": "2026-03-20T10:42:42+01:00",
          "tree_id": "8082c0815c3c53b9966a1db5287ca7c6d97bac73",
          "url": "https://github.com/allegro/hermes/commit/68d907221b203f9b1a63acbdd594cc111fd34ca9"
        },
        "date": 1774000217723,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.286297358249381,
            "range": "0.3406045852603585",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 205337795.1708045,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.060575171619076,
            "range": "0.03138437803949397",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 151876111.33333334,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7351.833369695886,
            "range": "374.62638443670954",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 68148.19570852676,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt)",
            "value": 328781.0358318261,
            "range": "26599.85817644393",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt) - gc.alloc.rate.norm",
            "value": 9104.10972735362,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt)",
            "value": 316930.74457271985,
            "range": "16435.03003073522",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt) - gc.alloc.rate.norm",
            "value": 9160.104373072185,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.28026460245762735,
            "range": "0.004535697071247883",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 68052.08997796486,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "faderskd@users.noreply.github.com",
            "name": "Daniel Fąderski",
            "username": "faderskd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cea6edf727cf6cf763156fbf1a99de95bee0f152",
          "message": "Replace deprecated webclient methods (#2033)",
          "timestamp": "2026-04-07T15:03:28+02:00",
          "tree_id": "5b292d490630537dcd27615ce67ad0850b4a87a8",
          "url": "https://github.com/allegro/hermes/commit/cea6edf727cf6cf763156fbf1a99de95bee0f152"
        },
        "date": 1775567510280,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.588517134571206,
            "range": "0.016220899105503193",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 188537159.26436782,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.243748043523743,
            "range": "0.3885608548409304",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 143003543.37768817,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7210.919355934414,
            "range": "304.7219882152508",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 68138.43053682744,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt)",
            "value": 332718.5122867332,
            "range": "11653.793198158248",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt) - gc.alloc.rate.norm",
            "value": 9104.112605501117,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt)",
            "value": 325364.7328850029,
            "range": "18477.294876423824",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt) - gc.alloc.rate.norm",
            "value": 9160.10726281543,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.28752948161877834,
            "range": "0.004236771136348016",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67933.65226830856,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michal.dabrowski@allegro.com",
            "name": "Michał Dąbrowski",
            "username": "michaldabrowski"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "885d65d148e9aecf99d6b97147971a41997d6fb4",
          "message": "Add KafkaMessageSender pools (#2032)\n\n* Add KafkaMessageSender pools\n\n* Use round-robin and equal distribution for producer pools. Log the pool distribution periodically.",
          "timestamp": "2026-04-15T13:50:01+02:00",
          "tree_id": "a7ae432bb6fccc78ecf8714b9bb830363b0320d8",
          "url": "https://github.com/allegro/hermes/commit/885d65d148e9aecf99d6b97147971a41997d6fb4"
        },
        "date": 1776254258772,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.515185209553994,
            "range": "0.014540866501368821",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 195970492.57142857,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.320941980503752,
            "range": "0.051964895938726496",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 144537521.2284946,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7555.6112985376685,
            "range": "355.33214482484874",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 68202.57127920317,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt)",
            "value": 324259.7905555376,
            "range": "47430.45817628539",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt) - gc.alloc.rate.norm",
            "value": 9104.105912838075,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt)",
            "value": 322478.5925861507,
            "range": "28409.883712982984",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt) - gc.alloc.rate.norm",
            "value": 9160.088879543293,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.26632089283096577,
            "range": "0.0043505760224780456",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 68184.44432389725,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6e52595d82e7788f25a2b95cccc05c18d0a6a830",
          "message": "Java 25, gradle 9.2, spring, spock and groovy update (#2000)\n\n* Java 25, gradle 9.2, spring, spock and groovy update\n\n* Java 25, gradle 9.2, spring, spock and groovy update\n\n* Upgrade setup-gradle in run-jmh\n\n---------\n\nCo-authored-by: Michał Dąbrowski <michal.dabrowski@allegro.com>",
          "timestamp": "2026-04-24T10:24:16+02:00",
          "tree_id": "94b80d9a0235b72093909600ceb05aa53593aef5",
          "url": "https://github.com/allegro/hermes/commit/6e52595d82e7788f25a2b95cccc05c18d0a6a830"
        },
        "date": 1777019540798,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.029889632015395,
            "range": "0.33196113156857326",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 167470209.85984847,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.658114243827766,
            "range": "0.2841639379902826",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 127795256.13221288,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 9800.917315652317,
            "range": "138.54786660482094",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67785.02801512492,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt)",
            "value": 216788.54025342563,
            "range": "19415.976197878976",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt) - gc.alloc.rate.norm",
            "value": 8592.072245265283,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt)",
            "value": 214397.31842218988,
            "range": "19570.873027106336",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt) - gc.alloc.rate.norm",
            "value": 8648.05280624754,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.20632666519377565,
            "range": "0.0034573306535963942",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67675.74998658926,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5514fe64d1f10787e409b137ab834999b5135997",
          "message": "Disable Curator EnsembleTracker by default (#2034)",
          "timestamp": "2026-04-27T12:19:02+02:00",
          "tree_id": "a0e51d468bf039027a40981601a79ba53bba4132",
          "url": "https://github.com/allegro/hermes/commit/5514fe64d1f10787e409b137ab834999b5135997"
        },
        "date": 1777285595744,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.570378389130415,
            "range": "0.038215602405923206",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 185983905.42528737,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.098092134965034,
            "range": "0.031232444928214323",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 143665952.2580645,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6688.617832627682,
            "range": "241.03971946752802",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 68088.95466178968,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt)",
            "value": 290419.52886193007,
            "range": "25753.40547996499",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.baselineSave (avgt) - gc.alloc.rate.norm",
            "value": 8672.095904289316,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt)",
            "value": 286062.03917976463,
            "range": "25131.513503289287",
            "unit": "ns/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.MessageRepositoryBenchmark.hermesImplSave (avgt) - gc.alloc.rate.norm",
            "value": 8696.08976552857,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.302197444824094,
            "range": "0.004590982125339004",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67709.81317858901,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michal.dabrowski@allegro.com",
            "name": "Michał Dąbrowski",
            "username": "michaldabrowski"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b59edcc6362eafc261b4fdfea3df81d575f3848a",
          "message": "Remove hermes-frontend buffers (#2012)",
          "timestamp": "2026-04-27T13:05:31+02:00",
          "tree_id": "c30a258ccf398ed8ae5c80f27fcb775293a6e4f2",
          "url": "https://github.com/allegro/hermes/commit/b59edcc6362eafc261b4fdfea3df81d575f3848a"
        },
        "date": 1777288289030,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.610381521788227,
            "range": "0.25013991859893403",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 186200742.15478924,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.358216403754888,
            "range": "0.05194265576930629",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 139441546.65725806,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7661.691676939175,
            "range": "287.0123282916021",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67427.02731683833,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.24539152141114692,
            "range": "0.004330523533770939",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67180.8103353294,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michal.dabrowski@allegro.com",
            "name": "Michał Dąbrowski",
            "username": "michaldabrowski"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5ed78d4c27ede2e76b0621f1d46f4685a428f948",
          "message": "Asynchronous sending in RestClientHermesSender (#2035)",
          "timestamp": "2026-05-07T11:19:51+02:00",
          "tree_id": "689f9c1d3a082842052eefa3b91c52070827efa6",
          "url": "https://github.com/allegro/hermes/commit/5ed78d4c27ede2e76b0621f1d46f4685a428f948"
        },
        "date": 1778146012695,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.386613831180747,
            "range": "0.35649686626138816",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 190448038.42857143,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.052897870919873,
            "range": "0.2854896998046771",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 144405733.0953405,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6768.053078208005,
            "range": "299.1780368863697",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67550.57863990984,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.2966255965082372,
            "range": "0.005130772051148885",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67349.26991881186,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "39851ac0f77bdb9f2f3219cf52b13d543e8b22df",
          "message": "Hermes client metrics descriptions  (#2038)\n\n* Add descriptions to Hermes client Micrometer metrics\n\n* Add descriptions to Hermes client Micrometer metrics\n\n* CR fixes",
          "timestamp": "2026-05-20T14:17:01+02:00",
          "tree_id": "438f831bf0ddda78f09fb5bcc09cbd7f14705aae",
          "url": "https://github.com/allegro/hermes/commit/39851ac0f77bdb9f2f3219cf52b13d543e8b22df"
        },
        "date": 1779279788873,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.272470148168167,
            "range": "0.39305153221300143",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 192732936.72620568,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.024647182183244,
            "range": "0.3831108598010258",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 141063101.39650536,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 9320.121667374506,
            "range": "306.71477140089394",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67568.46276228531,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.21577026566752522,
            "range": "0.0043646387369197116",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67393.49831983664,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bcb3ba4b9bdd50829fe240917fbb470b1ce82dde",
          "message": "Clear error message for topic removal (#2039)\n\n* Clear error message for topic removal\n\n* Clear error message for topic removal",
          "timestamp": "2026-05-20T15:24:01+02:00",
          "tree_id": "56ad4179b4606203cc58f225c86c5131943682c6",
          "url": "https://github.com/allegro/hermes/commit/bcb3ba4b9bdd50829fe240917fbb470b1ce82dde"
        },
        "date": 1779283799557,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.582157395057757,
            "range": "0.2673123641491696",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 184365061.40689656,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.256676569078328,
            "range": "0.3614395925998016",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 139672687.97580644,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7153.008796751036,
            "range": "342.7901708633789",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67188.91245867113,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.2754850968594513,
            "range": "0.004600807033045305",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67540.60860097384,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "85355196+3750@users.noreply.github.com",
            "name": "Marcin M",
            "username": "3750"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a5b3f10bbf55ce46d586ae48ba5085e49d353d6",
          "message": "Document message processing time (#1999)\n\nCo-authored-by: Mateusz <76775507+szczygiel-m@users.noreply.github.com>",
          "timestamp": "2026-05-22T10:35:21+02:00",
          "tree_id": "0b9b888dfe8a4656a7f18a52989ad31b3e97bfda",
          "url": "https://github.com/allegro/hermes/commit/0a5b3f10bbf55ce46d586ae48ba5085e49d353d6"
        },
        "date": 1779439395279,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.523931784750125,
            "range": "0.2878115795472247",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 188322093.4515599,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.051926455484548,
            "range": "0.2846073536376643",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 144641707.2716846,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6798.829103370136,
            "range": "218.7380664449202",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67330.15157127076,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.29199034255713974,
            "range": "0.00474669238463288",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67613.3442207544,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9ef2f957054265cc4a07c4ae9b8a9e54b9699fae",
          "message": "Include cause details in Avro validation error responses (#2036)\n\n* Include cause details in Avro validation error responses\n\n* CR fixes",
          "timestamp": "2026-05-22T13:35:58+02:00",
          "tree_id": "bd15f6fb77efd94486bf6a4ed085ee6916043383",
          "url": "https://github.com/allegro/hermes/commit/9ef2f957054265cc4a07c4ae9b8a9e54b9699fae"
        },
        "date": 1779450114854,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.613227470525118,
            "range": "0.09831480449270373",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 184786352.23908046,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.108615108776359,
            "range": "0.060010667959440336",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 142440293.04973117,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7492.528651677535,
            "range": "190.96791549936458",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67579.27439772057,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.2818074132541305,
            "range": "0.005355513060303235",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67469.54803658425,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "faderskd@users.noreply.github.com",
            "name": "Daniel Fąderski",
            "username": "faderskd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "92e41085234ba95ad1938a1249395e8e4c88d62b",
          "message": "Add broker latency label indicating broker datacenter (#2040)\n\n* Add broker latency label indicating broker datacenter\n\n* Fix google-java-format failure in BrokerMetrics\n\n* Fix tests\n\n* Update readme related to running tests\n\n---------\n\nCo-authored-by: copilot-swe-agent[bot] <198982749+Copilot@users.noreply.github.com>",
          "timestamp": "2026-05-29T10:47:43+02:00",
          "tree_id": "f4b21579bf9bddda3997a4e51f186518c830b5b8",
          "url": "https://github.com/allegro/hermes/commit/92e41085234ba95ad1938a1249395e8e4c88d62b"
        },
        "date": 1780044824354,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.526931885051643,
            "range": "0.28682835354576164",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 187543608.61083746,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.143619900771677,
            "range": "0.28131769253132033",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 141633514.13037634,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6686.349697959894,
            "range": "282.2924896495537",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67626.03514974465,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.29854239654542514,
            "range": "0.004490748007592942",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67533.20421159135,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "faderskd@users.noreply.github.com",
            "name": "Daniel Fąderski",
            "username": "faderskd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec02cab48173610434b4d4adf0391940dee14b82",
          "message": "Convert broker latency to non-histogram timer (#2042)\n\n* Convert broker latency to non-histogram timer\n\n* Fix docs about reported latency",
          "timestamp": "2026-07-15T11:39:32+02:00",
          "tree_id": "cb192e90a88080eeca8ec55cf4d5f094a518d56e",
          "url": "https://github.com/allegro/hermes/commit/ec02cab48173610434b4d4adf0391940dee14b82"
        },
        "date": 1784108782236,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.50858821569802,
            "range": "0.03954258079824614",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 194533468.85714284,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.228272182287267,
            "range": "0.3943672813094897",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 145050388.64946234,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7901.489588568004,
            "range": "275.2022788428683",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67352.41330689022,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.26795317735860325,
            "range": "0.004473379732704737",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67549.08301713367,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "143bddaf59135eee25d4df498bb51e36c97388e9",
          "message": "Enhance consistency view (#2043)\n\n* Add batch inconsistent topic cleanup\n\n* Add ability to delete all unused topics at once in consistency view\n\n* Add ability to delete all unused topics at once in consistency view\n\n* Add ability to delete all unused topics at once in consistency view",
          "timestamp": "2026-07-21T10:11:03+02:00",
          "tree_id": "20acdbcd5242286550342246e0827b36171e821d",
          "url": "https://github.com/allegro/hermes/commit/143bddaf59135eee25d4df498bb51e36c97388e9"
        },
        "date": 1784621825127,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.495113854000131,
            "range": "0.4010569524516717",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 189604717.1050903,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.107928170786044,
            "range": "0.03245044440729789",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 143729460.47311828,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6566.341775092994,
            "range": "164.87214706393357",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67425.79977697985,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.30445550151986056,
            "range": "0.004916359784916054",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67566.41186071254,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michal.dabrowski@allegro.com",
            "name": "Michał Dąbrowski",
            "username": "michaldabrowski"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "159c2f4670017905bed0336c53303807af8e2e0e",
          "message": "Fix add contraint form label (#2046)",
          "timestamp": "2026-07-21T14:53:56+02:00",
          "tree_id": "3e4205becd5d7ef0e46c9a1e5974d92b4f248242",
          "url": "https://github.com/allegro/hermes/commit/159c2f4670017905bed0336c53303807af8e2e0e"
        },
        "date": 1784638787100,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.5020956976396915,
            "range": "0.04622476502558515",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 193956558.0952381,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.226652222649316,
            "range": "0.3893450432894448",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 145436448.70394266,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7547.383368013908,
            "range": "228.8786587792575",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67474.09391662871,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.2647488044242456,
            "range": "0.004398115608291514",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67395.44392484469,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d0726960dfbabe87f967eaf7591d54f546886d9",
          "message": "Ensuring all status codes are metered in hermes-frontend (#2045)\n\n* Ensuring all status codes are metered in hermes-frontend\n\n* Ensuring all status codes are metered in hermes-frontend\n\n* Ensuring all status codes are metered in hermes-frontend\n\n* Added more test for coverage",
          "timestamp": "2026-07-21T15:35:55+02:00",
          "tree_id": "a2057c9df354ffc28d6d0dc3a064ce773964dc47",
          "url": "https://github.com/allegro/hermes/commit/0d0726960dfbabe87f967eaf7591d54f546886d9"
        },
        "date": 1784641307152,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.304856588954294,
            "range": "0.04358541883322259",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 193075411.52380952,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.06839775799852,
            "range": "0.2925394047873044",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 144671894.12186378,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6633.165432664745,
            "range": "308.45978891422027",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67545.9720009167,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.29994758962209084,
            "range": "0.005121874592041501",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67605.32725561557,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b0acb60a9895c88492cf1a478406b586904b537f",
          "message": "Clarified what message preview is (#2044)\n\nCo-authored-by: Michał Dąbrowski <michal.dabrowski@allegro.com>",
          "timestamp": "2026-07-21T15:59:11+02:00",
          "tree_id": "2d6b25ed14446c2f2b9e4619e7dfe737d056b937",
          "url": "https://github.com/allegro/hermes/commit/b0acb60a9895c88492cf1a478406b586904b537f"
        },
        "date": 1784642714323,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.4823399637444155,
            "range": "0.3424109227159902",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 191735001.79638752,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.101185238583998,
            "range": "0.020754375721476363",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 143444500.0860215,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6823.264331478752,
            "range": "220.54160700830852",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67515.84802317487,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.288416698078264,
            "range": "0.004672919775904151",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67397.7458036484,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "98b954b7ce6eafa335ef84f15cc913f12cf5b014",
          "message": "Increase max rate limit from 5000 to 10000 (#2048)",
          "timestamp": "2026-07-22T10:27:45+02:00",
          "tree_id": "62f3a5a77f24a39aba321f1cf58482f1e9cce5f1",
          "url": "https://github.com/allegro/hermes/commit/98b954b7ce6eafa335ef84f15cc913f12cf5b014"
        },
        "date": 1784709223905,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.327570677031733,
            "range": "0.21276025736362603",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 194337222.52380952,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.09115836030867,
            "range": "0.027299894700445866",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 143378979.2688172,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6455.237794189612,
            "range": "193.28559166987745",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67363.31621026211,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.3091816065549845,
            "range": "0.00519449463495593",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67824.57432939902,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d6c7b2c124345e0a6bd4f11c8cb92ad4c3a8fb74",
          "message": "Removing endpoint interpolation mechanism (#2049)",
          "timestamp": "2026-07-23T15:01:54+02:00",
          "tree_id": "8a4e725f596dcf53630290795d14e587486598d4",
          "url": "https://github.com/allegro/hermes/commit/d6c7b2c124345e0a6bd4f11c8cb92ad4c3a8fb74"
        },
        "date": 1784812073286,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.418955331814281,
            "range": "0.3785662274843624",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 197245666.5520282,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.166385398581324,
            "range": "0.45297027515845967",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 146945491.16747004,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7581.4375418127465,
            "range": "1024.6198519835825",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67375.29221674484,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.2610764682507405,
            "range": "0.004508860229942316",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67588.46695781188,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cb7cf9283466cd549d575f1402a434277545b4df",
          "message": "Batch subscription retry and discard policy docs (#2047)",
          "timestamp": "2026-07-24T10:54:07+02:00",
          "tree_id": "82162eb50c1f18ffb77fa268f61e3a8a06bbe7b5",
          "url": "https://github.com/allegro/hermes/commit/cb7cf9283466cd549d575f1402a434277545b4df"
        },
        "date": 1784883594461,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.148576694393476,
            "range": "0.28931064784277255",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 166949877.5492424,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.691719963736233,
            "range": "0.04386227053899932",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 128634282.9579832,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 9814.26969597626,
            "range": "211.47343442057416",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67666.11650697484,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.203487106703797,
            "range": "0.0032428099416397013",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67506.3824675282,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "682a12c76d142222575b7bf9df0584e5c5b904d6",
          "message": "HTTP Header filtering documentation addition (#2050)",
          "timestamp": "2026-07-27T10:20:43+02:00",
          "tree_id": "b7acfa1a05d98de924adc32284415d2f948e4718",
          "url": "https://github.com/allegro/hermes/commit/682a12c76d142222575b7bf9df0584e5c5b904d6"
        },
        "date": 1785140806776,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.43782482074421,
            "range": "0.3623023563488109",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 190582842.45155993,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.05679097335906,
            "range": "0.28027542906753744",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 144842654.0143369,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6739.077666762209,
            "range": "242.53794583365513",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67529.31258832249,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.2867619296878426,
            "range": "0.004852476589138931",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67457.310277194,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wojciech.a.sowa@allegro.pl",
            "name": "Wojciech Sowa",
            "username": "WojciechSova"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4eb8301f89c4eb1ab88ab1dba87d17a919453b7a",
          "message": "Simplify throughput limiter (#2051)",
          "timestamp": "2026-07-27T11:37:26+02:00",
          "tree_id": "eb3162f9941d5a6e3e32c44eec872d74ce5e58a3",
          "url": "https://github.com/allegro/hermes/commit/4eb8301f89c4eb1ab88ab1dba87d17a919453b7a"
        },
        "date": 1785145399910,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.421294109693057,
            "range": "0.37501121910477075",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 195946708.86948857,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.20558095728334,
            "range": "0.5065561362559581",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 147353876.5146459,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7669.075303486985,
            "range": "233.53836903339584",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67585.41944683931,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.26605274765512077,
            "range": "0.004511849957500323",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67437.46808061302,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "76775507+szczygiel-m@users.noreply.github.com",
            "name": "Mateusz",
            "username": "szczygiel-m"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e63d396a58c3508bd499a5cf6eb8e5e7a71ac369",
          "message": "Add Kafka topic config reconciler for hermes-management and console (#2053)\n\n* Add Kafka topic config reconciler for hermes-management and console\n\n* Add Kafka topic config reconciler for hermes-management and console\n\n* Add Kafka topic config reconciler for hermes-management and console\n\n* Add Kafka topic config reconciler for hermes-management and console\n\n* Add Kafka topic config reconciler for hermes-management and console",
          "timestamp": "2026-08-07T14:49:42+02:00",
          "tree_id": "22a9381e661b4176216e1353ee4170e80106e864",
          "url": "https://github.com/allegro/hermes/commit/e63d396a58c3508bd499a5cf6eb8e5e7a71ac369"
        },
        "date": 1786107397649,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.444279785425991,
            "range": "0.3975654085042986",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 190913139.48275864,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.102428742466197,
            "range": "0.022393946113424816",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 143809523.05376342,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6683.294456605112,
            "range": "396.1675142933678",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67477.91162797296,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.29633410675546457,
            "range": "0.00482654828420914",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67541.41099365526,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "faderskd@users.noreply.github.com",
            "name": "Daniel Fąderski",
            "username": "faderskd"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c31ce23cec7895bc28d8d61db9d8e065662a98e",
          "message": "Schema version visible in console (#2054)\n\n* Initial version of schema version displaying\n\n* Improved UI for displaying hermes schema version\n\n* Improved UI for displaying hermes schema version\n\n* Improved UI for displaying hermes schema version\n\n* Review\n\n* Code polishing\n\n* Code polishing\n\n* Code refactor\n\n* Code refactor\n\n* Code refactor\n\n* Code refactor\n\n* Code lint\n\n* Code review fixes",
          "timestamp": "2026-08-18T17:08:00+02:00",
          "tree_id": "af5dae2ac8441ee53842ff0aa3990e2f525d40c6",
          "url": "https://github.com/allegro/hermes/commit/2c31ce23cec7895bc28d8d61db9d8e065662a98e"
        },
        "date": 1787066025857,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.538722412788449,
            "range": "0.08268870550628196",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 171983327.4811828,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.24745139431739,
            "range": "0.08946199492567337",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 129153825.15742297,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 11985.643373343266,
            "range": "824.0900499526882",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67438.7300174856,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.16427227435258632,
            "range": "0.002911283941490274",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67188.09870010418,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michal.dabrowski@allegro.com",
            "name": "Michał Dąbrowski",
            "username": "michaldabrowski"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd23c1d314aab3f44d4b07232ec26a3ed93fe16d",
          "message": "Bump node to 22.23.4 (#2056)\n\n* Bump node to 22.23.4\n\n* Bump node to 22.23.4 on ci\n\n* Update cloud-sdk image as previous one is no longer available",
          "timestamp": "2026-10-22T11:40:03+02:00",
          "tree_id": "dd819f19ccbcfbe92413ab8f1c9385022b234860",
          "url": "https://github.com/allegro/hermes/commit/fd23c1d314aab3f44d4b07232ec26a3ed93fe16d"
        },
        "date": 1792662413507,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.231669793369433,
            "range": "0.11304348164760532",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 200834110.15873015,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.037207889930846,
            "range": "0.03828241039717179",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 148239764,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 6526.305585850587,
            "range": "173.43737101482415",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67489.99786718906,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.3076524352966335,
            "range": "0.005205223226338452",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67342.85494123354,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michal.dabrowski@allegro.com",
            "name": "Michał Dąbrowski",
            "username": "michaldabrowski"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "41a54b910c4d14907a65c5d926edcc529b8eac39",
          "message": "Update Kafka client to 4.1.2 (#2058)\n\n* Update Kafka client to 4.1.2\n\n* Handle GroupIdNotFoundException",
          "timestamp": "2026-12-08T12:47:45+01:00",
          "tree_id": "14988adad8bb701501fa4ccd9d04ac0a70953948",
          "url": "https://github.com/allegro/hermes/commit/41a54b910c4d14907a65c5d926edcc529b8eac39"
        },
        "date": 1796730833707,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.217520487426379,
            "range": "0.06407913517086458",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 159645913.80392158,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.889897346493253,
            "range": "0.4040691538940944",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 119002722.23376007,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 14581.76699924741,
            "range": "93.73813964400901",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67286.64262155317,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.13343968179768284,
            "range": "0.0029077127432346156",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67605.20659653313,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michal.dabrowski@allegro.com",
            "name": "Michał Dąbrowski",
            "username": "michaldabrowski"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ffe5b2449c1f2e4f73fe8b21e2811a0928630406",
          "message": "Fix retry backoff max interval label in console (#2059)",
          "timestamp": "2026-12-14T13:17:32+01:00",
          "tree_id": "64ae5a3fda9e45383582cd51392917fee8e3cd65",
          "url": "https://github.com/allegro/hermes/commit/ffe5b2449c1f2e4f73fe8b21e2811a0928630406"
        },
        "date": 1797251005646,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.164785785421131,
            "range": "0.26953766407373664",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 160497305.19073084,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 8.681206423758274,
            "range": "0.0419459357373055",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 122895184.66666667,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 15059.35558583362,
            "range": "577.5812853326984",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67455.2638231846,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.1451834267426986,
            "range": "0.005555178956625736",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67377.7493965508,
            "unit": "B/op"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "michal.dabrowski@allegro.com",
            "name": "Michał Dąbrowski",
            "username": "michaldabrowski"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5560dfa38881ce92d9225fc070382d81657d05e9",
          "message": "Tolerate missing offline storage retention in console topic view and edit form (#2060)",
          "timestamp": "2026-12-29T11:52:32+01:00",
          "tree_id": "6b2f85c39ec9dd4ca908777b7f9bc2e1d7cfa5e3",
          "url": "https://github.com/allegro/hermes/commit/5560dfa38881ce92d9225fc070382d81657d05e9"
        },
        "date": 1798541918270,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 6.987299576677558,
            "range": "0.28594378238852847",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 203249389.5308642,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt)",
            "value": 7.821485322858561,
            "range": "0.2647677395595776",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.consumer.HermesConsumerFilteringBenchmark.benchmarkConsumingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 151170981.8758621,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt)",
            "value": 7109.848841359481,
            "range": "252.5268520070742",
            "unit": "ops/s"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingThroughput (thrpt) - gc.alloc.rate.norm",
            "value": 67370.07731308274,
            "unit": "B/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample)",
            "value": 0.28336269431603667,
            "range": "0.004577336006611191",
            "unit": "ms/op"
          },
          {
            "name": "pl.allegro.tech.hermes.benchmark.frontend.HermesServerBenchmark.benchmarkPublishingLatency (sample) - gc.alloc.rate.norm",
            "value": 67581.2047313713,
            "unit": "B/op"
          }
        ]
      }
    ]
  }
}