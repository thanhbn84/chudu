'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "c7201952bda09d0408d06fb569e45464",
"assets/AssetManifest.bin.json": "880fb604be19f26e95cbe3d2e87e3858",
"assets/AssetManifest.json": "0071dfa307189d7ba59fe494d4db8d92",
"assets/assets/data/en/calls/a1.json": "f09fc10c61da83a102a224cff6154ade",
"assets/assets/data/en/calls/a2.json": "921771a4213c9009ef5273aab02698d8",
"assets/assets/data/en/calls/b1.json": "3a6fb451e452ea4fa1606d289ca131b0",
"assets/assets/data/en/calls/b1plus.json": "80975440a1d79616f65d14ee9e3bbfdd",
"assets/assets/data/en/calls/b2.json": "e02000e030e66f92d945b82b2979adc3",
"assets/assets/data/en/calls/b2plus.json": "717d928d65a7abfba4870bd7649bcc06",
"assets/assets/data/en/calls/c1.json": "84b0caf36260cadc39c649b3366d972b",
"assets/assets/data/en/calls/c2.json": "1ee9f24184295654e44f63201de6cad6",
"assets/assets/data/en/calls/c2plus.json": "2de3006256f33997388797f054a09bba",
"assets/assets/data/en/calls/index.json": "aca7b4754653d2527736f997da7047ef",
"assets/assets/data/en/calls/placement.json": "af4d7783c42a61fb6b1759b81ab22e01",
"assets/assets/data/en/calls/trends.json": "b626f92608b284164b08f55c8c414f9f",
"assets/assets/data/en/courses.json": "d79a1f2990d01ab6097aab9bdc2ce35d",
"assets/assets/data/en/exams/ielts1.json": "0e4b97ef73af9ba5a4e5eb46ee95a6d0",
"assets/assets/data/en/exams/ielts2.json": "f57658960d184c303a36186c7a47a972",
"assets/assets/data/en/exams/ielts3.json": "c5d8e1116d0d261a817f70e3d40524f6",
"assets/assets/data/en/exams/ielts4.json": "76d5759606fdc597ea0ca73ce546340c",
"assets/assets/data/en/exams/ielts5.json": "5866ef37e3798bcc3a47227b5dfb2d92",
"assets/assets/data/en/exams/ielts6.json": "c7c1a3e83f212bcb83aac5ffba2348d6",
"assets/assets/data/en/exams/ielts7.json": "d60df56447487c039e667caaa52864b6",
"assets/assets/data/en/passages/ielts1.json": "52f5ee61ef14077de8e4a051866e624f",
"assets/assets/data/en/passages/ielts2.json": "c8118adde5801c1bc148f5820c01b3e2",
"assets/assets/data/en/passages/ielts3.json": "e99687bde413d79a5d51044f0d516cd2",
"assets/assets/data/en/passages/ielts4.json": "5c12988e6bf07932abcb1c30653f756c",
"assets/assets/data/en/passages/ielts5.json": "32b808b8a0c5900d43475655e596764f",
"assets/assets/data/en/passages/ielts6.json": "5ff41153d2c8a4b7225e30aa559c62cb",
"assets/assets/data/en/passages/ielts7.json": "9886a80977f78864552217c8a7fa6bba",
"assets/assets/data/en/vocab/ielts1.json": "83c3327e6d72dbc82a29009d856816b8",
"assets/assets/data/en/vocab/ielts2.json": "7c2a6de73b586e00ecd4c536a4ded854",
"assets/assets/data/en/vocab/ielts3.json": "9ec816b7057617010b991a4219030bfd",
"assets/assets/data/en/vocab/ielts4.json": "475474edf939424cce979e7bf5383b07",
"assets/assets/data/en/vocab/ielts5.json": "f6c44651be7a282239c20bd10ef93401",
"assets/assets/data/en/vocab/ielts6.json": "68ed04a3ea2289c939f5b3f45a808f26",
"assets/assets/data/en/vocab/ielts7.json": "bc0b919ea553770b1b30eff92cf652ea",
"assets/assets/data/ja/calls/index.json": "f7baf0005c24f0043f6eb86fce21d782",
"assets/assets/data/ja/calls/n1.json": "1e3b1fee4646c8c888d327aaa7fffb4a",
"assets/assets/data/ja/calls/n2.json": "9e3b05e574fb2e4248a1f48a210827d9",
"assets/assets/data/ja/calls/n3.json": "f590e56caa56315caf1a48d7b6fec4ac",
"assets/assets/data/ja/calls/n4.json": "257d96efbfca6f9d15f543ca2c50e6c9",
"assets/assets/data/ja/calls/n5.json": "1f86877b097efec523dcafb71ee061fd",
"assets/assets/data/ja/calls/placement.json": "8fb53f8cb3e556ad3bb7b36eb966816f",
"assets/assets/data/ja/calls/trends.json": "dd0a5987a35a28a97c9766b2d47135ac",
"assets/assets/data/ja/courses.json": "0fa2e3e51c1c82c2a10950712ca12f71",
"assets/assets/data/ja/exams/jlpt1.json": "670297aa11437ce86e9c71518fa09280",
"assets/assets/data/ja/exams/jlpt2.json": "cfd0baf9451b0b3d03bdc4d16c3c22d3",
"assets/assets/data/ja/exams/jlpt3.json": "4c0dcb323ba2d44ddb0b100d8b6f153f",
"assets/assets/data/ja/exams/jlpt4.json": "384d370a4a8af894f41d9775ba466339",
"assets/assets/data/ja/exams/jlpt5.json": "aaa0091ebea066e04049f015dd84bd7b",
"assets/assets/data/ja/kana_strokes.json": "c7cb1ec1137444eaafd15f476809b11e",
"assets/assets/data/ja/passages/jlpt1.json": "3209a27f74112733e06653bf810e3542",
"assets/assets/data/ja/passages/jlpt2.json": "70ce79a9b9b9b929eb40428f075340f0",
"assets/assets/data/ja/passages/jlpt3.json": "65e5ac9ddb14ff03fb527a5ac07af111",
"assets/assets/data/ja/passages/jlpt4.json": "88dfbc5d0e3d379fb9ce94cab779305e",
"assets/assets/data/ja/passages/jlpt5.json": "0f80e0e83cc08ee787b051f916b26117",
"assets/assets/data/ja/vocab/jlpt1.json": "5dc29e5d486d3f8656d05d600ec506b4",
"assets/assets/data/ja/vocab/jlpt2.json": "01f4b19d504fc9166c31866a44e88c01",
"assets/assets/data/ja/vocab/jlpt3.json": "bb607940dea31536ae73d925e9b070c0",
"assets/assets/data/ja/vocab/jlpt4.json": "eaf9114182e029e87761e2ad48dec182",
"assets/assets/data/ja/vocab/jlpt5.json": "ddb0e67c814288e839111642b357fcd0",
"assets/assets/data/ko/courses.json": "f03540c5f94b8b23e10a37c7c1f6ee41",
"assets/assets/data/ko/exams/topik1.json": "0b7b454f8f323f96ccb812ba2c3624d2",
"assets/assets/data/ko/exams/topik2.json": "0f18517082ca8801d9a7cea4a180ba6c",
"assets/assets/data/ko/exams/topik3.json": "7571467f2da0d7b2ac980e952b6964dc",
"assets/assets/data/ko/exams/topik4.json": "38b8b88bfc2bb15e688cba5cf4b2e4b4",
"assets/assets/data/ko/exams/topik5.json": "f4dfd1ee6650b045558fa1048a3711b6",
"assets/assets/data/ko/exams/topik6.json": "9643417c2e05839253b9ddd4317e9d99",
"assets/assets/data/ko/passages/topik1.json": "5962cf2a0cc84bd178c558adaf0a33ea",
"assets/assets/data/ko/passages/topik2.json": "70ef3ed60dc023a2ef04876c1c18fe9d",
"assets/assets/data/ko/passages/topik3.json": "0da897006725fcc1ea4cf09eb33a0df7",
"assets/assets/data/ko/passages/topik4.json": "c231be975b19667dc0c8f34d25fcaf39",
"assets/assets/data/ko/passages/topik5.json": "cb1c97d0dc75e64df2d7f1250e56508e",
"assets/assets/data/ko/passages/topik6.json": "33d045a3f3a34ad5193f4726ad65ef79",
"assets/assets/data/ko/vocab/topik1.json": "42f96c052e443b49887da630e83f1f4f",
"assets/assets/data/ko/vocab/topik2.json": "433d63093048bed333c78da8803aecd8",
"assets/assets/data/ko/vocab/topik3.json": "06e70ecd683cac404542b8e16f64563f",
"assets/assets/data/ko/vocab/topik4.json": "0422ecb02020e7de9223baa791eed838",
"assets/assets/data/ko/vocab/topik5.json": "25ba633ba76201a8d648399ee6ed24a1",
"assets/assets/data/ko/vocab/topik6.json": "1699e45f0c42b6a88cf9c51ed027c59a",
"assets/assets/data/zh/calls/hsk1.json": "2bac6184dcc7830c2b6397f3d566d3f8",
"assets/assets/data/zh/calls/hsk2.json": "df1575811f5df4b287fc3d0da888eaa0",
"assets/assets/data/zh/calls/hsk3.json": "846037072df9a9738429a63932ede381",
"assets/assets/data/zh/calls/hsk4.json": "5277985fedcba3c87d220f8985d038a6",
"assets/assets/data/zh/calls/hsk5.json": "54a01e15b14f766ee99a8bc96e491714",
"assets/assets/data/zh/calls/hsk6.json": "0b9d0e68dc20ec7046a048278e7304e7",
"assets/assets/data/zh/calls/hsk7.json": "29a960cb05629c56bd93668d6deacce5",
"assets/assets/data/zh/calls/hsk8.json": "a19e373862d157f740974c8e43bf8910",
"assets/assets/data/zh/calls/hsk9.json": "2267af703e9895e68ed0bbb6133f01a2",
"assets/assets/data/zh/calls/index.json": "3d8d1c6697be6c24171a0db1afa85cc3",
"assets/assets/data/zh/calls/placement.json": "45d5a6dee2ef90e3d87d1088bc7a6d06",
"assets/assets/data/zh/calls/trends.json": "41ee252c4dc4b88461d8cb8e0cda2ad4",
"assets/assets/data/zh/courses.json": "e44219745223e7ea763dbd671a1a69b9",
"assets/assets/data/zh/exams/hsk1.json": "d21eea96aefe8756c173eccf9214a75e",
"assets/assets/data/zh/exams/hsk2.json": "a448469e8475af75df110b3f95b5a2d0",
"assets/assets/data/zh/exams/hsk3.json": "650bcd54a6e750c49a13c7193f0c0aaf",
"assets/assets/data/zh/exams/hsk4.json": "efcfdeea5b69e045e04092c2ecad3243",
"assets/assets/data/zh/exams/hsk5.json": "df7713bdc6a76b73883a1e8619d1d4c9",
"assets/assets/data/zh/exams/hsk6.json": "70da19fe08228abf336a197f6d4ee42e",
"assets/assets/data/zh/exams/hsk7.json": "89664be4316d44accdc912e4eb073367",
"assets/assets/data/zh/exams/hsk8.json": "7513f975ca56a837f11e3ea4eece85cc",
"assets/assets/data/zh/exams/hsk9.json": "9278622f134c0f305151ff0d92b2203c",
"assets/assets/data/zh/listen/hsk1.json": "9d781164a3146fa3304878eab7fd1bba",
"assets/assets/data/zh/listen/hsk2.json": "80360cfe038739d629314d8585e8b994",
"assets/assets/data/zh/listen/hsk3.json": "59ff283a9791a798e9a81c70cebe3310",
"assets/assets/data/zh/listen/hsk4.json": "55d7fab328b45f59780b47b84437c5da",
"assets/assets/data/zh/listen/hsk5.json": "dfefb1d8e76c50ad73cda714e3c9c833",
"assets/assets/data/zh/listen/hsk6.json": "3298bfd941f50faf8c999e7b20ec6793",
"assets/assets/data/zh/listen/hsk7.json": "a9ada2b78b1d9501943e80474c00129f",
"assets/assets/data/zh/listen/hsk8.json": "640c645a3fa8fdbff04fdb23fd7693aa",
"assets/assets/data/zh/listen/hsk9.json": "8ef994568e2d744236f5e436799360ef",
"assets/assets/data/zh/listen/index.json": "49f5375944aed9c307b7cced45bc373f",
"assets/assets/data/zh/passages/hsk1.json": "802bbc32750852e5667725a55c858516",
"assets/assets/data/zh/passages/hsk2.json": "f377432537ef3202d326add3194622a7",
"assets/assets/data/zh/passages/hsk3.json": "9b1cb02848c7793ec8096142c11a4c0c",
"assets/assets/data/zh/passages/hsk4.json": "ae44083963897d7229c219c358c77851",
"assets/assets/data/zh/passages/hsk5.json": "8df7cd814f295a74faf9e66bc27f7b16",
"assets/assets/data/zh/passages/hsk6.json": "d4c9644417184c22eec8ea7f2e5ee92b",
"assets/assets/data/zh/passages/hsk7.json": "1756dcd9d82d98cb43eea6a9d0429bec",
"assets/assets/data/zh/passages/hsk8.json": "8a1f861605fb1f5d062c2d9b4002f761",
"assets/assets/data/zh/passages/hsk9.json": "f7d1b8a09c1f33b8091a8f419570f52e",
"assets/assets/data/zh/vocab/hsk1.json": "33749d93ae5d4b994145d9bd4db7f26a",
"assets/assets/data/zh/vocab/hsk2.json": "226af801917a696736369b8b68448fe4",
"assets/assets/data/zh/vocab/hsk3.json": "273513f3d01bee6d54c0777ea09c89ef",
"assets/assets/data/zh/vocab/hsk4.json": "a775b21c6a3fa578fab23b11696df58e",
"assets/assets/data/zh/vocab/hsk5.json": "6ace7c8b1b035a36374a176de0807919",
"assets/assets/data/zh/vocab/hsk6.json": "b6b4b1b3c90aa710b25d617f53776df0",
"assets/assets/data/zh/vocab/hsk7.json": "4eb56e4b390c2a16f10ab47fae8b077c",
"assets/assets/data/zh/vocab/hsk8.json": "b6b8bc2ceea4dbb34c94223fc1df31a5",
"assets/assets/data/zh/vocab/hsk9.json": "8c0e8de8fb9c09fe68e47b00fea80d8b",
"assets/assets/sounds/correct.wav": "b41990cf8f8950acac4bea24ca0fea1a",
"assets/assets/sounds/finish.wav": "a001d9e861b646a015e794721b158198",
"assets/assets/sounds/wrong.wav": "56e0ab3ae35726c6ba03f2ad8017f690",
"assets/FontManifest.json": "7b2a36307916a9721811788013e65289",
"assets/fonts/MaterialIcons-Regular.otf": "c247c23ec14bc89ff91bf74526b471b1",
"assets/NOTICES": "ab9ad371b96cb42f5e2fd9edf426139a",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"audio/zh/listen/hsk1/zh-listen-hsk1-01.mp3": "0f4f229f669d953adba11e13a6456001",
"audio/zh/listen/hsk1/zh-listen-hsk1-02.mp3": "6daf794e79e0ffdc6d28277550dedf7e",
"audio/zh/listen/hsk1/zh-listen-hsk1-03.mp3": "0e5f58b6ddd5d722d61e2241486e3439",
"audio/zh/listen/hsk1/zh-listen-hsk1-04.mp3": "a898b348c602b40c16f2385a58f82348",
"audio/zh/listen/hsk1/zh-listen-hsk1-05.mp3": "3d20fbcd5ec0c12bfe7e4671534685b3",
"audio/zh/listen/hsk1/zh-listen-hsk1-06.mp3": "694bae640c71d857ae49f349498d8170",
"audio/zh/listen/hsk1/zh-listen-hsk1-07.mp3": "b5a1c17ce2e84696e6e1b1ee06f1fb84",
"audio/zh/listen/hsk1/zh-listen-hsk1-08.mp3": "237ab8ca56a15ec19244e13f12c500d2",
"audio/zh/listen/hsk1/zh-listen-hsk1-09.mp3": "1a823010f5c23be74eabdca4d3bab69f",
"audio/zh/listen/hsk1/zh-listen-hsk1-10.mp3": "98768b3709950af893147e5e047e53eb",
"audio/zh/listen/hsk1/zh-listen-hsk1-11.mp3": "32ab30f8219edceaedc1b372363af047",
"audio/zh/listen/hsk1/zh-listen-hsk1-12.mp3": "4a3f5e1b6158101eff2ed3937cad2f46",
"audio/zh/listen/hsk1/zh-listen-hsk1-13.mp3": "962c0f97b59f81480c79d2cceab7c3e7",
"audio/zh/listen/hsk1/zh-listen-hsk1-14.mp3": "5e5d6664b72bb212c74e63b3aaa1b09b",
"audio/zh/listen/hsk1/zh-listen-hsk1-15.mp3": "1d0a9ab51c215b5f6e1884a95dc195d8",
"audio/zh/listen/hsk2/zh-listen-hsk2-01.mp3": "78a93bcbae297bbfd05b394fdee7faf0",
"audio/zh/listen/hsk2/zh-listen-hsk2-02.mp3": "6eb9afc33627aa5f36e696c9f87ba56e",
"audio/zh/listen/hsk2/zh-listen-hsk2-03.mp3": "82d3070b66ba1ce69162c20d28d43d8b",
"audio/zh/listen/hsk2/zh-listen-hsk2-04.mp3": "835cb7ca85cb6ddb99143f418faeb2ba",
"audio/zh/listen/hsk2/zh-listen-hsk2-05.mp3": "529a281e4803b57d995ed30098c9104e",
"audio/zh/listen/hsk2/zh-listen-hsk2-06.mp3": "0fbea684bcc9e5ba93ea7715ae691122",
"audio/zh/listen/hsk2/zh-listen-hsk2-07.mp3": "002e6a521255f544076c2775f391a0a6",
"audio/zh/listen/hsk2/zh-listen-hsk2-08.mp3": "126caa3f1e5f7ba81cb11358fa1c1da7",
"audio/zh/listen/hsk2/zh-listen-hsk2-09.mp3": "9f614b9ef80283c6800b0a6142502320",
"audio/zh/listen/hsk2/zh-listen-hsk2-10.mp3": "614be181f5d303e7dd39556f52d47067",
"audio/zh/listen/hsk2/zh-listen-hsk2-11.mp3": "db6185dd5dae0aa310b3a93881ab8129",
"audio/zh/listen/hsk2/zh-listen-hsk2-12.mp3": "4764320ec16c2d86d7e439fc252c5080",
"audio/zh/listen/hsk2/zh-listen-hsk2-13.mp3": "f10ba02d7ccc3d98f65295dc4c875e34",
"audio/zh/listen/hsk2/zh-listen-hsk2-14.mp3": "dee1de0510613592b1157d0ff0cd77d4",
"audio/zh/listen/hsk2/zh-listen-hsk2-15.mp3": "a9a3b44757a7e480870063c8605415b0",
"audio/zh/listen/hsk3/zh-listen-hsk3-01.mp3": "de423c5a43ad6e2b4d741ba1c2aa938a",
"audio/zh/listen/hsk3/zh-listen-hsk3-02.mp3": "0bd8db43afc858f93573efea5f170c15",
"audio/zh/listen/hsk3/zh-listen-hsk3-03.mp3": "ec8f43743a23bad688a210ca6b3b8ce7",
"audio/zh/listen/hsk3/zh-listen-hsk3-04.mp3": "8f9879d15d6c820a8f6752afc34132ec",
"audio/zh/listen/hsk3/zh-listen-hsk3-05.mp3": "05309ac7e824f472673ffacebd8f4834",
"audio/zh/listen/hsk3/zh-listen-hsk3-06.mp3": "c610d72977486272a84c7999a8a98b60",
"audio/zh/listen/hsk3/zh-listen-hsk3-07.mp3": "71b49d51681f3826a08fca238d5ca82e",
"audio/zh/listen/hsk3/zh-listen-hsk3-08.mp3": "ee49d287bf80d6f206beddb8eb5f0b19",
"audio/zh/listen/hsk3/zh-listen-hsk3-09.mp3": "d294c8572cafada0132ec4b615a924fc",
"audio/zh/listen/hsk3/zh-listen-hsk3-10.mp3": "1db4cdc8779efca726ae08f912e448bf",
"audio/zh/listen/hsk3/zh-listen-hsk3-11.mp3": "8b78e784dddf46ed46593eb4676fc216",
"audio/zh/listen/hsk3/zh-listen-hsk3-12.mp3": "d370968ddb8778ce772b7d305172c5e3",
"audio/zh/listen/hsk3/zh-listen-hsk3-13.mp3": "2e8f11755cdacd8dbfe2feda4d632474",
"audio/zh/listen/hsk3/zh-listen-hsk3-14.mp3": "9befbddb6205dc3fdb50cbfcf10e73de",
"audio/zh/listen/hsk3/zh-listen-hsk3-15.mp3": "a6e9a7073be64e45ccdfd095aa50e719",
"audio/zh/listen/hsk3/zh-listen-hsk3-16.mp3": "df29316404afa6f5ed911c6f085b7cb7",
"audio/zh/listen/hsk3/zh-listen-hsk3-17.mp3": "cb9ca7621903f0eb9d8c57d23794a156",
"audio/zh/listen/hsk3/zh-listen-hsk3-18.mp3": "87a5f37bebeaf03e4ad12cb342898bb4",
"audio/zh/listen/hsk3/zh-listen-hsk3-19.mp3": "9be73003aa2bf890a921715fc5bfb8ef",
"audio/zh/listen/hsk3/zh-listen-hsk3-20.mp3": "dde20f58ea3f261a8c96ea61aa815f06",
"audio/zh/listen/hsk4/zh-listen-hsk4-01.mp3": "f1b5d23b4afb79babbb6331e2b0bec84",
"audio/zh/listen/hsk4/zh-listen-hsk4-02.mp3": "5501aebbe814b7654ef60e8b8c3623bf",
"audio/zh/listen/hsk4/zh-listen-hsk4-03.mp3": "d8350effbf2a10bccda1c4225bdd84d3",
"audio/zh/listen/hsk4/zh-listen-hsk4-04.mp3": "df00566206212829eb77b047c832530f",
"audio/zh/listen/hsk4/zh-listen-hsk4-05.mp3": "f59231093a04c619bcc4c74eb7387e22",
"audio/zh/listen/hsk4/zh-listen-hsk4-06.mp3": "366ce9b2ad93d890668bb4a651b5d163",
"audio/zh/listen/hsk4/zh-listen-hsk4-07.mp3": "630eb36796b421b0225980b5a5bdb168",
"audio/zh/listen/hsk4/zh-listen-hsk4-08.mp3": "85cda7238062260e109e214600d6e4ad",
"audio/zh/listen/hsk4/zh-listen-hsk4-09.mp3": "c7088c6c0b427ecfb5372ed6abb5dc84",
"audio/zh/listen/hsk4/zh-listen-hsk4-10.mp3": "506df7f0e58eb448041091746b04b119",
"audio/zh/listen/hsk4/zh-listen-hsk4-11.mp3": "d0e1351e7f09d45c283274c58ce133fb",
"audio/zh/listen/hsk4/zh-listen-hsk4-12.mp3": "6eab6fdb2b5f197ae1edd89da16683d5",
"audio/zh/listen/hsk4/zh-listen-hsk4-13.mp3": "8480f07a6897fe15efba7980bcc1fc6e",
"audio/zh/listen/hsk4/zh-listen-hsk4-14.mp3": "4bfbd80c65cb2ef00812a01dd21ef28a",
"audio/zh/listen/hsk4/zh-listen-hsk4-15.mp3": "457298d0bda63a5762ff5c5777d00c5a",
"audio/zh/listen/hsk4/zh-listen-hsk4-16.mp3": "3215148299c8451d106c0c047289ced7",
"audio/zh/listen/hsk4/zh-listen-hsk4-17.mp3": "4d938a4c353dc6025d324786c0894124",
"audio/zh/listen/hsk4/zh-listen-hsk4-18.mp3": "b2065b783d7be24ecd87567ec0e7714d",
"audio/zh/listen/hsk4/zh-listen-hsk4-19.mp3": "a92132d2fb2e857e51950b6139c49dd5",
"audio/zh/listen/hsk4/zh-listen-hsk4-20.mp3": "cb4a7a8758f5391a1bf48aa3dbd5d3d7",
"audio/zh/listen/hsk5/zh-listen-hsk5-01.mp3": "a62bbea36d8c19584d9f3b01acdf4c73",
"audio/zh/listen/hsk5/zh-listen-hsk5-02.mp3": "7142a59e3939a41f86398f29141482b1",
"audio/zh/listen/hsk5/zh-listen-hsk5-03.mp3": "26e531ba728c188de7d5b10821b2219c",
"audio/zh/listen/hsk5/zh-listen-hsk5-04.mp3": "d78147fd546cb7d0c96d0e824a93c1b2",
"audio/zh/listen/hsk5/zh-listen-hsk5-05.mp3": "8f03ebb5ebd4e6d6e853bfa40ea8fce7",
"audio/zh/listen/hsk5/zh-listen-hsk5-06.mp3": "d2cbe00a65a954987343fc0b000b2b12",
"audio/zh/listen/hsk5/zh-listen-hsk5-07.mp3": "d7bbb72a6da334634c9f572345da1ad0",
"audio/zh/listen/hsk5/zh-listen-hsk5-08.mp3": "9a6ef1bd2d2b76e1827c9c2ce36dbb7c",
"audio/zh/listen/hsk5/zh-listen-hsk5-09.mp3": "688f97d96b3249f9e40f043cda350dd7",
"audio/zh/listen/hsk5/zh-listen-hsk5-10.mp3": "1907055000978a8aa70d0bdcd0c1971a",
"audio/zh/listen/hsk5/zh-listen-hsk5-11.mp3": "f23052ad3fdcdb4901ab7f74960b7f82",
"audio/zh/listen/hsk5/zh-listen-hsk5-12.mp3": "6081c9eee910e221aa1eccdda683774e",
"audio/zh/listen/hsk5/zh-listen-hsk5-13.mp3": "f2044fdefd65958eba234db69c08918e",
"audio/zh/listen/hsk5/zh-listen-hsk5-14.mp3": "2c56e80dd7b0361ccb093c5bfaf30810",
"audio/zh/listen/hsk5/zh-listen-hsk5-15.mp3": "dd5407d5275c07981e29d5d451ada364",
"audio/zh/listen/hsk5/zh-listen-hsk5-16.mp3": "01fbfa4bf7dcb94fc00d446d6aefb6ad",
"audio/zh/listen/hsk5/zh-listen-hsk5-17.mp3": "f0498c09d512853d2ac98f0a44f0c177",
"audio/zh/listen/hsk5/zh-listen-hsk5-18.mp3": "cc258fd7310d79cf370c443707beb829",
"audio/zh/listen/hsk5/zh-listen-hsk5-19.mp3": "2de3a736cb746f788d1e8d18b1ee7bd9",
"audio/zh/listen/hsk5/zh-listen-hsk5-20.mp3": "ea9c21298c45103718ce29745fe35dad",
"audio/zh/listen/hsk6/zh-listen-hsk6-01.mp3": "a140d9b95af8e4904855dfe374830ec1",
"audio/zh/listen/hsk6/zh-listen-hsk6-02.mp3": "092b43af6d3bf8b8967cb3a8f29c42a9",
"audio/zh/listen/hsk6/zh-listen-hsk6-03.mp3": "86e69a6aec9d1b755724a0f0d05c8d25",
"audio/zh/listen/hsk6/zh-listen-hsk6-04.mp3": "6eb700807c116a95a2604dd7a70ca652",
"audio/zh/listen/hsk6/zh-listen-hsk6-05.mp3": "89ec1d84a6645663d3d0806ae45ca629",
"audio/zh/listen/hsk6/zh-listen-hsk6-06.mp3": "77610b8a12e1754737af6ac772c69a7e",
"audio/zh/listen/hsk6/zh-listen-hsk6-07.mp3": "1814e1c0ee9ee9fa1c30ef354805d5cd",
"audio/zh/listen/hsk6/zh-listen-hsk6-08.mp3": "9474ff5ee0767a16ada3d7a00d070c10",
"audio/zh/listen/hsk6/zh-listen-hsk6-09.mp3": "8134de0831f0b37c4a5c87b2079bf401",
"audio/zh/listen/hsk6/zh-listen-hsk6-10.mp3": "49947846c14e4f0f890a2ed5ef1e6828",
"audio/zh/listen/hsk6/zh-listen-hsk6-11.mp3": "2421a5415e8d59d1cfc58574623dd0cd",
"audio/zh/listen/hsk6/zh-listen-hsk6-12.mp3": "2977bb67aeeb828f8bdd1efe8e6a3139",
"audio/zh/listen/hsk6/zh-listen-hsk6-13.mp3": "89ce5ceff719da253cd3ad4b4f6703c6",
"audio/zh/listen/hsk6/zh-listen-hsk6-14.mp3": "5cf398c8734d98a3d4d18f3edbb90a90",
"audio/zh/listen/hsk6/zh-listen-hsk6-15.mp3": "b6d5b25ef34c615903aa904a448e9ff7",
"audio/zh/listen/hsk6/zh-listen-hsk6-16.mp3": "7decd1f3ad4d4cdf1020db1de8c62c94",
"audio/zh/listen/hsk6/zh-listen-hsk6-17.mp3": "1e3cdb8c8c22be472fec34e3bc95f98d",
"audio/zh/listen/hsk6/zh-listen-hsk6-18.mp3": "346ba72985ddc51ea6ce7a7021cbc685",
"audio/zh/listen/hsk6/zh-listen-hsk6-19.mp3": "dca53853f1930d752cd5fa4dfd05001a",
"audio/zh/listen/hsk6/zh-listen-hsk6-20.mp3": "a85797068846aee549f75d3aff770144",
"audio/zh/listen/hsk7/zh-listen-hsk7-01.mp3": "15a9a904a4fbd6918e9168a8753cbc1a",
"audio/zh/listen/hsk7/zh-listen-hsk7-02.mp3": "cadb712b6b5e9b96ce7cb168e5808e6c",
"audio/zh/listen/hsk7/zh-listen-hsk7-03.mp3": "88dc9f26b30faafc56be2af8ff160cea",
"audio/zh/listen/hsk7/zh-listen-hsk7-04.mp3": "fd13b2c18c7e439ef15363c798fc0d1e",
"audio/zh/listen/hsk7/zh-listen-hsk7-05.mp3": "70697599b3390df39c437adbf2506d7d",
"audio/zh/listen/hsk7/zh-listen-hsk7-06.mp3": "bc08b0fa31c4290776ef94b75d838bd4",
"audio/zh/listen/hsk7/zh-listen-hsk7-07.mp3": "85de5678cf9997099e251a157850e1c0",
"audio/zh/listen/hsk7/zh-listen-hsk7-08.mp3": "0f091d51c1866afaa02acd3656c28d34",
"audio/zh/listen/hsk7/zh-listen-hsk7-09.mp3": "a25f647a0f8a127aa5a66def6460b567",
"audio/zh/listen/hsk7/zh-listen-hsk7-10.mp3": "402f9388df236d1a88d168462f795d28",
"audio/zh/listen/hsk7/zh-listen-hsk7-11.mp3": "9f511e151c6b09b037cd24d41a988b2e",
"audio/zh/listen/hsk7/zh-listen-hsk7-12.mp3": "c1bce82ae34224f54a526fac306a2827",
"audio/zh/listen/hsk7/zh-listen-hsk7-13.mp3": "49593c42cb496f475055fa114268069e",
"audio/zh/listen/hsk7/zh-listen-hsk7-14.mp3": "5cad5b542ea50c0a8930682773264493",
"audio/zh/listen/hsk7/zh-listen-hsk7-15.mp3": "0b8009ee8b8500578ddbd9f0eb62b7bf",
"audio/zh/listen/hsk8/zh-listen-hsk8-01.mp3": "30e345aece9ac73a4713fe36a2ebab89",
"audio/zh/listen/hsk8/zh-listen-hsk8-02.mp3": "a2fdd3d30a7fd860ec8f4d4fc5131545",
"audio/zh/listen/hsk8/zh-listen-hsk8-03.mp3": "553410dde522021c3ec76475389e0af1",
"audio/zh/listen/hsk8/zh-listen-hsk8-04.mp3": "c8fbd5f945ade88d45c46cf491f491e0",
"audio/zh/listen/hsk8/zh-listen-hsk8-05.mp3": "76e6ab6a113061e35ff2cba483daa5df",
"audio/zh/listen/hsk8/zh-listen-hsk8-06.mp3": "b303ed3eabfa12bcaef849a66c1d8e9e",
"audio/zh/listen/hsk8/zh-listen-hsk8-07.mp3": "d8c52b7066cb71625e3e07f42b42c27d",
"audio/zh/listen/hsk8/zh-listen-hsk8-08.mp3": "24b312ec43133a3a67674ce7ebf69a2e",
"audio/zh/listen/hsk8/zh-listen-hsk8-09.mp3": "372025aa54bb24eb2104de4655b2bdf4",
"audio/zh/listen/hsk8/zh-listen-hsk8-10.mp3": "47491902ef8023969c4789cb8765f984",
"audio/zh/listen/hsk8/zh-listen-hsk8-11.mp3": "b4ac9a13bb11d446380f4ce106ebbd2d",
"audio/zh/listen/hsk8/zh-listen-hsk8-12.mp3": "f85609e815840d167bcd02d5bf62c726",
"audio/zh/listen/hsk8/zh-listen-hsk8-13.mp3": "4f73a2cfd76740990359cb28aeb1c349",
"audio/zh/listen/hsk8/zh-listen-hsk8-14.mp3": "23a137937a42487ff199d5afc0ef92d3",
"audio/zh/listen/hsk8/zh-listen-hsk8-15.mp3": "b466acd801a7d952686f35ea5676f349",
"audio/zh/listen/hsk9/zh-listen-hsk9-01.mp3": "fd5b23906bfc0a1171a2f2452426214e",
"audio/zh/listen/hsk9/zh-listen-hsk9-02.mp3": "cd57b0f6b9ac189e8fb26867645b5318",
"audio/zh/listen/hsk9/zh-listen-hsk9-03.mp3": "2439b49dfc69bcd32604a579983591e8",
"audio/zh/listen/hsk9/zh-listen-hsk9-04.mp3": "22db8a25ae6379fb49c87c6cd7eda7c7",
"audio/zh/listen/hsk9/zh-listen-hsk9-05.mp3": "cfed4ce9b986a52fd9f2551631d28207",
"audio/zh/listen/hsk9/zh-listen-hsk9-06.mp3": "e82001e411e5a2fd90c781bdde17aafe",
"audio/zh/listen/hsk9/zh-listen-hsk9-07.mp3": "5206313a828d482d61088b3eab1719c9",
"audio/zh/listen/hsk9/zh-listen-hsk9-08.mp3": "35f19c75180e51ac1d1b62f18d13f57f",
"audio/zh/listen/hsk9/zh-listen-hsk9-09.mp3": "eceb99fed616fc756ac35a1b85f776c4",
"audio/zh/listen/hsk9/zh-listen-hsk9-10.mp3": "40ffc334e152ac797413c67cacec47f7",
"audio/zh/listen/hsk9/zh-listen-hsk9-11.mp3": "cdd0d73221e47e5c46e7105d62075dfe",
"audio/zh/listen/hsk9/zh-listen-hsk9-12.mp3": "6056436753cb2ada0d65eb0939eb5fff",
"audio/zh/listen/hsk9/zh-listen-hsk9-13.mp3": "c980ddafee6398bf47a28ab1d9def40b",
"audio/zh/listen/hsk9/zh-listen-hsk9-14.mp3": "ead199a6e6509d046c31eaeedf51f1d3",
"audio/zh/listen/hsk9/zh-listen-hsk9-15.mp3": "d2cfd55a1bc3b4f9de0e463208e228b8",
"canvaskit/canvaskit.js": "26eef3024dbc64886b7f48e1b6fb05cf",
"canvaskit/canvaskit.js.symbols": "efc2cd87d1ff6c586b7d4c7083063a40",
"canvaskit/canvaskit.wasm": "e7602c687313cfac5f495c5eac2fb324",
"canvaskit/chromium/canvaskit.js": "b7ba6d908089f706772b2007c37e6da4",
"canvaskit/chromium/canvaskit.js.symbols": "e115ddcfad5f5b98a90e389433606502",
"canvaskit/chromium/canvaskit.wasm": "ea5ab288728f7200f398f60089048b48",
"canvaskit/skwasm.js": "ac0f73826b925320a1e9b0d3fd7da61c",
"canvaskit/skwasm.js.symbols": "96263e00e3c9bd9cd878ead867c04f3c",
"canvaskit/skwasm.wasm": "828c26a0b1cc8eb1adacbdd0c5e8bcfa",
"canvaskit/skwasm.worker.js": "89990e8c92bcb123999aa81f7e203b1c",
"favicon.png": "4b11d07cad44b0e96e5c3426a2d9443b",
"flutter.js": "4b2350e14c6650ba82871f60906437ea",
"flutter_bootstrap.js": "6394e892dd3514707eb69d66f4907eaf",
"icons/Icon-192.png": "76e0b05821565d6523af60297d30039f",
"icons/Icon-512.png": "65654790ff80e7eab27ee9e3d8b8f1eb",
"icons/Icon-maskable-192.png": "2f5e02371a64ff65941e531b4cb128e6",
"icons/Icon-maskable-512.png": "67c9ba22d8bca693d3d0ab4ee7008588",
"index.html": "dcd2a017662a3da015d14ef94ebfe565",
"/": "dcd2a017662a3da015d14ef94ebfe565",
"main.dart.js": "ef160fd8cba972eb67dfaa1504225915",
"manifest.json": "d849fc1ed0e982f71fb54d2a5d0d543b",
"version.json": "92423a56b92e8699bdef5181d2070270"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
