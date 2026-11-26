// Three annotation levels from the published v1.0.0 atlas, checked against per-cell H5AD.
window.SKIN_ATLAS_CELL_TYPES = {
  "systems": [
    {
      "name": "人体皮肤",
      "lineages": 7,
      "types": 31,
      "subtypes": 71,
      "cells": 656319
    },
    {
      "name": "皮肤类器官",
      "lineages": 7,
      "types": 15,
      "subtypes": 18,
      "cells": 231055
    },
    {
      "name": "工程化 3D 皮肤",
      "lineages": 5,
      "types": 7,
      "subtypes": 5,
      "cells": 55250
    }
  ],
  "groups": [
    {
      "name": "上皮谱系",
      "sourceLabel": "Epithelial",
      "cells": [
        92395,
        72911,
        28417
      ],
      "children": [
        {
          "name": "表面上皮",
          "sourceLabel": "Surface epithelium",
          "cells": [
            82525,
            32723,
            28296
          ],
          "children": [
            {
              "name": "基底层角质形成细胞",
              "sourceLabel": "Basal keratinocyte",
              "cells": [
                34941,
                1375,
                15824
              ]
            },
            {
              "name": "基底上层角质形成细胞",
              "sourceLabel": "Suprabasal keratinocyte",
              "cells": [
                47226,
                4584,
                0
              ]
            },
            {
              "name": "早期表面外胚层样细胞",
              "sourceLabel": "Early surface ectoderm-like",
              "cells": [
                358,
                26764,
                0
              ]
            },
            {
              "name": "颗粒层角质形成细胞",
              "sourceLabel": "Granular keratinocyte",
              "cells": [
                0,
                0,
                5396
              ]
            },
            {
              "name": "棘层角质形成细胞",
              "sourceLabel": "Spinous keratinocyte",
              "cells": [
                0,
                0,
                4876
              ]
            },
            {
              "name": "增殖型角质形成细胞",
              "sourceLabel": "Cycling keratinocyte",
              "cells": [
                0,
                0,
                2002
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Surface epithelium",
              "cells": [
                0,
                0,
                198
              ]
            }
          ]
        },
        {
          "name": "附属器上皮",
          "sourceLabel": "Appendage epithelium",
          "cells": [
            9569,
            38185,
            0
          ],
          "children": [
            {
              "name": "外根鞘样细胞",
              "sourceLabel": "Outer root sheath-like",
              "cells": [
                9260,
                25377,
                0
              ]
            },
            {
              "name": "基板／毛母质样细胞",
              "sourceLabel": "Placode/matrix-like",
              "cells": [
                285,
                6318,
                0
              ]
            },
            {
              "name": "伴随层样细胞",
              "sourceLabel": "Companion layer-like",
              "cells": [
                11,
                3736,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Appendage epithelium",
              "cells": [
                13,
                2754,
                0
              ]
            }
          ]
        },
        {
          "name": "皮脂腺细胞样",
          "sourceLabel": "Sebocyte-like",
          "cells": [
            296,
            0,
            0
          ]
        },
        {
          "name": "仅标注到谱系",
          "sourceLabel": "Epithelial",
          "cells": [
            5,
            2003,
            121
          ]
        }
      ]
    },
    {
      "name": "间质谱系",
      "sourceLabel": "Stromal",
      "cells": [
        317667,
        145233,
        25315
      ],
      "children": [
        {
          "name": "成纤维细胞",
          "sourceLabel": "Fibroblast",
          "cells": [
            259586,
            138144,
            24671
          ],
          "children": [
            {
              "name": "基质富集型成纤维细胞",
              "sourceLabel": "Matrix-rich fibroblast",
              "cells": [
                180713,
                127048,
                0
              ]
            },
            {
              "name": "肌成纤维细胞样",
              "sourceLabel": "Myofibroblast-like",
              "cells": [
                53381,
                1198,
                0
              ]
            },
            {
              "name": "毛囊相关成纤维细胞样",
              "sourceLabel": "Follicle-associated fibroblast-like",
              "cells": [
                23996,
                9839,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Fibroblast",
              "cells": [
                1496,
                59,
                24671
              ]
            }
          ]
        },
        {
          "name": "血管壁细胞",
          "sourceLabel": "Mural cell",
          "cells": [
            36561,
            1716,
            493
          ],
          "children": [
            {
              "name": "平滑肌细胞样",
              "sourceLabel": "Smooth muscle-like",
              "cells": [
                23110,
                754,
                0
              ]
            },
            {
              "name": "周细胞样",
              "sourceLabel": "Pericyte-like",
              "cells": [
                13451,
                945,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Mural cell",
              "cells": [
                0,
                17,
                493
              ]
            }
          ]
        },
        {
          "name": "脂肪细胞",
          "sourceLabel": "Adipocyte",
          "cells": [
            20457,
            10,
            0
          ]
        },
        {
          "name": "软骨样细胞",
          "sourceLabel": "Cartilage-like",
          "cells": [
            36,
            5361,
            0
          ]
        },
        {
          "name": "仅标注到谱系",
          "sourceLabel": "Stromal",
          "cells": [
            1027,
            2,
            151
          ]
        }
      ]
    },
    {
      "name": "造血与免疫谱系",
      "sourceLabel": "Hematopoietic",
      "cells": [
        177655,
        3,
        853
      ],
      "children": [
        {
          "name": "T 细胞",
          "sourceLabel": "T cell",
          "cells": [
            52404,
            0,
            0
          ],
          "children": [
            {
              "name": "辅助性 T 细胞",
              "sourceLabel": "Helper T cell",
              "cells": [
                19970,
                0,
                0
              ]
            },
            {
              "name": "细胞毒性 T 细胞",
              "sourceLabel": "Cytotoxic T cell",
              "cells": [
                8746,
                0,
                0
              ]
            },
            {
              "name": "CD4 T 细胞",
              "sourceLabel": "CD4 T cell",
              "cells": [
                6650,
                0,
                0
              ]
            },
            {
              "name": "调节性 T 细胞",
              "sourceLabel": "Regulatory T cell",
              "cells": [
                6618,
                0,
                0
              ]
            },
            {
              "name": "CD8 T 细胞",
              "sourceLabel": "CD8 T cell",
              "cells": [
                4211,
                0,
                0
              ]
            },
            {
              "name": "Innate T type3",
              "sourceLabel": "Innate T type3",
              "cells": [
                733,
                0,
                0
              ]
            },
            {
              "name": "Innate T type1",
              "sourceLabel": "Innate T type1",
              "cells": [
                716,
                0,
                0
              ]
            },
            {
              "name": "CD8 记忆性 T 细胞",
              "sourceLabel": "CD8 memory T cell",
              "cells": [
                363,
                0,
                0
              ]
            },
            {
              "name": "初始 CD8 T 细胞",
              "sourceLabel": "Naive CD8 T cell",
              "cells": [
                60,
                0,
                0
              ]
            },
            {
              "name": "CD8 细胞毒性 T 细胞",
              "sourceLabel": "CD8 cytotoxic T cell",
              "cells": [
                54,
                0,
                0
              ]
            },
            {
              "name": "CD4 记忆性 T 细胞",
              "sourceLabel": "CD4 memory T cell",
              "cells": [
                37,
                0,
                0
              ]
            },
            {
              "name": "CD4 辅助性 T 细胞",
              "sourceLabel": "CD4 helper T cell",
              "cells": [
                29,
                0,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "T cell",
              "cells": [
                4217,
                0,
                0
              ]
            }
          ]
        },
        {
          "name": "巨噬细胞",
          "sourceLabel": "Macrophage",
          "cells": [
            38481,
            1,
            198
          ],
          "children": [
            {
              "name": "LYVE1 高表达巨噬细胞",
              "sourceLabel": "LYVE1++ macrophage",
              "cells": [
                17466,
                0,
                0
              ]
            },
            {
              "name": "MHC II 阳性巨噬细胞",
              "sourceLabel": "MHCII+ macrophage",
              "cells": [
                5741,
                0,
                0
              ]
            },
            {
              "name": "Macro_1",
              "sourceLabel": "Macro_1",
              "cells": [
                4989,
                0,
                0
              ]
            },
            {
              "name": "TML macrophage",
              "sourceLabel": "TML macrophage",
              "cells": [
                1417,
                0,
                0
              ]
            },
            {
              "name": "Macro_2",
              "sourceLabel": "Macro_2",
              "cells": [
                1118,
                0,
                0
              ]
            },
            {
              "name": "Inf_mac",
              "sourceLabel": "Inf_mac",
              "cells": [
                1037,
                0,
                0
              ]
            },
            {
              "name": "铁循环巨噬细胞",
              "sourceLabel": "Iron-recycling macrophage",
              "cells": [
                659,
                0,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Macrophage",
              "cells": [
                6054,
                1,
                198
              ]
            }
          ]
        },
        {
          "name": "树突状细胞",
          "sourceLabel": "Dendritic cell",
          "cells": [
            21612,
            0,
            0
          ],
          "children": [
            {
              "name": "moDC",
              "sourceLabel": "moDC",
              "cells": [
                11683,
                0,
                0
              ]
            },
            {
              "name": "DC2",
              "sourceLabel": "DC2",
              "cells": [
                4935,
                0,
                0
              ]
            },
            {
              "name": "MigDC",
              "sourceLabel": "MigDC",
              "cells": [
                1884,
                0,
                0
              ]
            },
            {
              "name": "DC1",
              "sourceLabel": "DC1",
              "cells": [
                1484,
                0,
                0
              ]
            },
            {
              "name": "pDC",
              "sourceLabel": "pDC",
              "cells": [
                862,
                0,
                0
              ]
            },
            {
              "name": "ASDC",
              "sourceLabel": "ASDC",
              "cells": [
                134,
                0,
                0
              ]
            },
            {
              "name": "Inflammatory DC",
              "sourceLabel": "Inflammatory DC",
              "cells": [
                76,
                0,
                0
              ]
            },
            {
              "name": "Migratory dendritic cell",
              "sourceLabel": "Migratory dendritic cell",
              "cells": [
                64,
                0,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Dendritic cell",
              "cells": [
                490,
                0,
                0
              ]
            }
          ]
        },
        {
          "name": "单核细胞",
          "sourceLabel": "Monocyte",
          "cells": [
            17310,
            0,
            591
          ],
          "children": [
            {
              "name": "经典型单核细胞",
              "sourceLabel": "Classical monocyte",
              "cells": [
                2408,
                0,
                591
              ]
            },
            {
              "name": "非经典型单核细胞",
              "sourceLabel": "Nonclassical monocyte",
              "cells": [
                2969,
                0,
                0
              ]
            },
            {
              "name": "活化／分化中的单核细胞",
              "sourceLabel": "Monocyte (activated/differentiating)",
              "cells": [
                2098,
                0,
                0
              ]
            },
            {
              "name": "单核细胞前体",
              "sourceLabel": "Monocyte precursor",
              "cells": [
                2015,
                0,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Monocyte",
              "cells": [
                7820,
                0,
                0
              ]
            }
          ]
        },
        {
          "name": "朗格汉斯细胞",
          "sourceLabel": "Langerhans cell",
          "cells": [
            12339,
            0,
            0
          ],
          "children": [
            {
              "name": "migLC",
              "sourceLabel": "migLC",
              "cells": [
                11305,
                0,
                0
              ]
            },
            {
              "name": "LC",
              "sourceLabel": "LC",
              "cells": [
                921,
                0,
                0
              ]
            },
            {
              "name": "驻留朗格汉斯细胞",
              "sourceLabel": "Resident Langerhans cell",
              "cells": [
                30,
                0,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Langerhans cell",
              "cells": [
                83,
                0,
                0
              ]
            }
          ]
        },
        {
          "name": "NK 细胞",
          "sourceLabel": "NK cell",
          "cells": [
            11876,
            0,
            0
          ],
          "children": [
            {
              "name": "NK",
              "sourceLabel": "NK",
              "cells": [
                715,
                0,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "NK cell",
              "cells": [
                11161,
                0,
                0
              ]
            }
          ]
        },
        {
          "name": "固有淋巴细胞",
          "sourceLabel": "Innate lymphoid cell",
          "cells": [
            8297,
            0,
            0
          ],
          "children": [
            {
              "name": "ILC1_3",
              "sourceLabel": "ILC1_3",
              "cells": [
                2857,
                0,
                0
              ]
            },
            {
              "name": "ILC3",
              "sourceLabel": "ILC3",
              "cells": [
                1256,
                0,
                0
              ]
            },
            {
              "name": "ILC2",
              "sourceLabel": "ILC2",
              "cells": [
                1205,
                0,
                0
              ]
            },
            {
              "name": "LTi",
              "sourceLabel": "LTi",
              "cells": [
                742,
                0,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Innate lymphoid cell",
              "cells": [
                2237,
                0,
                0
              ]
            }
          ]
        },
        {
          "name": "B 细胞",
          "sourceLabel": "B cell",
          "cells": [
            7000,
            0,
            0
          ],
          "children": [
            {
              "name": "前 B 细胞",
              "sourceLabel": "Pre B cell",
              "cells": [
                1527,
                0,
                0
              ]
            },
            {
              "name": "原 B 细胞",
              "sourceLabel": "Pro B cell",
              "cells": [
                992,
                0,
                0
              ]
            },
            {
              "name": "早期原 B 细胞",
              "sourceLabel": "Pre pro B cell",
              "cells": [
                376,
                0,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "B cell",
              "cells": [
                4105,
                0,
                0
              ]
            }
          ]
        },
        {
          "name": "肥大细胞",
          "sourceLabel": "Mast cell",
          "cells": [
            5492,
            0,
            0
          ],
          "children": [
            {
              "name": "Mast cell (medium)",
              "sourceLabel": "Mast cell (medium)",
              "cells": [
                2547,
                0,
                0
              ]
            },
            {
              "name": "Mast cell (most mature)",
              "sourceLabel": "Mast cell (most mature)",
              "cells": [
                757,
                0,
                0
              ]
            },
            {
              "name": "Mast_cell",
              "sourceLabel": "Mast_cell",
              "cells": [
                392,
                0,
                0
              ]
            },
            {
              "name": "Mast cell (earliest)",
              "sourceLabel": "Mast cell (earliest)",
              "cells": [
                277,
                0,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Mast cell",
              "cells": [
                1519,
                0,
                0
              ]
            }
          ]
        },
        {
          "name": "红系细胞",
          "sourceLabel": "Erythroid",
          "cells": [
            922,
            2,
            0
          ]
        },
        {
          "name": "造血祖细胞",
          "sourceLabel": "Hematopoietic progenitor",
          "cells": [
            666,
            0,
            0
          ],
          "children": [
            {
              "name": "HSC",
              "sourceLabel": "HSC",
              "cells": [
                227,
                0,
                0
              ]
            },
            {
              "name": "MEMP - Megak",
              "sourceLabel": "MEMP - Megak",
              "cells": [
                190,
                0,
                0
              ]
            },
            {
              "name": "MEMP - Early erythroid",
              "sourceLabel": "MEMP - Early erythroid",
              "cells": [
                156,
                0,
                0
              ]
            },
            {
              "name": "Eo/baso/mast cell progenitor",
              "sourceLabel": "Eo/baso/mast cell progenitor",
              "cells": [
                86,
                0,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Hematopoietic progenitor",
              "cells": [
                7,
                0,
                0
              ]
            }
          ]
        },
        {
          "name": "中性粒细胞",
          "sourceLabel": "Neutrophil",
          "cells": [
            388,
            0,
            0
          ],
          "children": [
            {
              "name": "Neutrophil1",
              "sourceLabel": "Neutrophil1",
              "cells": [
                141,
                0,
                0
              ]
            },
            {
              "name": "Neutrophil2",
              "sourceLabel": "Neutrophil2",
              "cells": [
                62,
                0,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Neutrophil",
              "cells": [
                185,
                0,
                0
              ]
            }
          ]
        },
        {
          "name": "淋巴系祖细胞",
          "sourceLabel": "Lymphoid progenitor",
          "cells": [
            264,
            0,
            0
          ]
        },
        {
          "name": "NKT 细胞",
          "sourceLabel": "NKT cell",
          "cells": [
            204,
            0,
            0
          ]
        },
        {
          "name": "巨核细胞",
          "sourceLabel": "Megakaryocyte",
          "cells": [
            178,
            0,
            0
          ]
        },
        {
          "name": "浆细胞",
          "sourceLabel": "Plasma cell",
          "cells": [
            165,
            0,
            0
          ],
          "children": [
            {
              "name": "Plasma",
              "sourceLabel": "Plasma",
              "cells": [
                58,
                0,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Plasma cell",
              "cells": [
                107,
                0,
                0
              ]
            }
          ]
        },
        {
          "name": "浆细胞样树突状细胞",
          "sourceLabel": "Plasmacytoid dendritic cell",
          "cells": [
            57,
            0,
            0
          ]
        },
        {
          "name": "仅标注到谱系",
          "sourceLabel": "Hematopoietic",
          "cells": [
            0,
            0,
            64
          ]
        }
      ]
    },
    {
      "name": "内皮谱系",
      "sourceLabel": "Endothelial",
      "cells": [
        43201,
        822,
        663
      ],
      "children": [
        {
          "name": "血管内皮",
          "sourceLabel": "Vascular endothelium",
          "cells": [
            34594,
            192,
            611
          ]
        },
        {
          "name": "淋巴管内皮",
          "sourceLabel": "Lymphatic endothelium",
          "cells": [
            8129,
            81,
            0
          ]
        },
        {
          "name": "仅标注到谱系",
          "sourceLabel": "Endothelial",
          "cells": [
            478,
            549,
            52
          ]
        }
      ]
    },
    {
      "name": "色素谱系",
      "sourceLabel": "Pigment",
      "cells": [
        7527,
        3763,
        2
      ],
      "children": [
        {
          "name": "黑色素细胞谱系",
          "sourceLabel": "Melanocyte lineage",
          "cells": [
            7515,
            3389,
            2
          ],
          "children": [
            {
              "name": "产色素黑色素细胞",
              "sourceLabel": "Pigmenting melanocyte",
              "cells": [
                5270,
                2934,
                0
              ]
            },
            {
              "name": "成黑色素细胞样",
              "sourceLabel": "Melanoblast-like",
              "cells": [
                2067,
                453,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Melanocyte lineage",
              "cells": [
                178,
                2,
                2
              ]
            }
          ]
        },
        {
          "name": "仅标注到谱系",
          "sourceLabel": "Pigment",
          "cells": [
            12,
            374,
            0
          ]
        }
      ]
    },
    {
      "name": "神经谱系",
      "sourceLabel": "Neural",
      "cells": [
        13567,
        7961,
        0
      ],
      "children": [
        {
          "name": "施旺细胞／胶质细胞",
          "sourceLabel": "Schwann/glial cell",
          "cells": [
            12547,
            5175,
            0
          ],
          "children": [
            {
              "name": "髓鞘形成施旺细胞样",
              "sourceLabel": "Myelinating Schwann-like",
              "cells": [
                11765,
                4905,
                0
              ]
            },
            {
              "name": "未成熟施旺细胞样",
              "sourceLabel": "Immature Schwann-like",
              "cells": [
                782,
                270,
                0
              ]
            }
          ]
        },
        {
          "name": "神经元",
          "sourceLabel": "Neuronal cell",
          "cells": [
            669,
            1993,
            0
          ],
          "children": [
            {
              "name": "成神经细胞样",
              "sourceLabel": "Neuroblast-like",
              "cells": [
                662,
                1852,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Neuronal cell",
              "cells": [
                7,
                141,
                0
              ]
            }
          ]
        },
        {
          "name": "神经嵴样细胞",
          "sourceLabel": "Neural crest-like",
          "cells": [
            351,
            793,
            0
          ]
        }
      ]
    },
    {
      "name": "肌肉谱系",
      "sourceLabel": "Muscle",
      "cells": [
        4307,
        362,
        0
      ],
      "children": [
        {
          "name": "骨骼肌细胞",
          "sourceLabel": "Skeletal muscle",
          "cells": [
            3483,
            278,
            0
          ],
          "children": [
            {
              "name": "成肌细胞样",
              "sourceLabel": "Myoblast-like",
              "cells": [
                1877,
                94,
                0
              ]
            },
            {
              "name": "肌细胞样",
              "sourceLabel": "Myocyte-like",
              "cells": [
                1606,
                79,
                0
              ]
            },
            {
              "name": "仅标注到细胞类型",
              "sourceLabel": "Skeletal muscle",
              "cells": [
                0,
                105,
                0
              ]
            }
          ]
        },
        {
          "name": "仅标注到谱系",
          "sourceLabel": "Muscle",
          "cells": [
            824,
            84,
            0
          ]
        }
      ]
    }
  ]
};
