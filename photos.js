/*
  프로젝트 목록
  ─────────────────────────────────────────────
  실제 사진으로 바꿀 때는 images/ 폴더에 파일을 넣고
  cover / images 경로를 "images/파일이름.jpg" 처럼 바꾸면 됩니다.

  slug     : 주소에 쓰일 영문 이름 (띄어쓰기 대신 - 사용)
  title    : 프로젝트 제목
  year     : 연도
  category : "commercial" (상업사진) | "personal" (작업사진)
  tags     : 프로젝트 정보에 보이는 분야 (space, editorial, portraits 등)
  client   : 클라이언트 (작업사진이면 시리즈명 등, 없으면 "")
  desc     : 프로젝트 설명 한두 줄 (없으면 "")
  cover    : 목록에 마우스를 올렸을 때 보이는 대표 이미지
  images   : 프로젝트 페이지에 위에서 아래로 보이는 이미지들
*/
const pic = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

/* 잠실주공5단지 — Adobe Portfolio 원래 사진 120장 + 바탕화면 5단지 폴더 주황색+빨간색 태그 사진 25장 */
const adobe = (id, w, h, small = false) => ({ src: `https://cdn.myportfolio.com/887927b8d4d9c325b794999df89ab62c/${id}`, w, h, small });
const img = (file, w, h) => ({ src: `images/jamsil/${file}`, w, h });

const JAMSIL = {
  slug: "jamsil-jugong-5", title: "잠실주공5단지아파트 (2021~)", year: "2021~", category: "personal",
  tags: ["documentary", "series"], client: "",
  desc: "잠실주공5단지아파트는 서울시 송파구에서 가장 오래된 아파트 2곳 중 하나다. 2021년 봄 끝자락부터 여름, 가을, 겨울. 22년 완연한 봄, 춥지만 다정한 겨울까지 잠실의 마지막 주공아파트를 기록한다. 어린 시절부터 성인이 된 지금까지 나에게 항상 좋은 기운을 주는 아파트이다. 사람냄새가 나서 정겹고, 행복에 겨운 작업이다.",
  cover: "https://cdn.myportfolio.com/887927b8d4d9c325b794999df89ab62c/934229e7-8345-4357-ad48-09b8161d560e_rw_1920.jpg?h=e730035d29af41266aa9938e5b039822",
  /* 한 줄(row)에 들어갈 사진들. 한 장이면 크게, 여러 장이면 같은 높이로 나란히. { text } 는 소제목 */
  rows: [
    /* ── Adobe Portfolio 에 있던 사진 (원래 배치 그대로) ── */
    [adobe("28357a3e-f6c1-4c30-adfe-ed6ac4bf9269_rw_1200.jpg?h=38701f374fa3a79f49d5293127b5f16c", 1920, 1566)],
    [adobe("934229e7-8345-4357-ad48-09b8161d560e_rw_1920.jpg?h=e730035d29af41266aa9938e5b039822", 479, 717), adobe("3f32d960-6601-43c9-a5f3-3fe16d870325_rw_1920.jpg?h=89cf3fb7641e1e57b7edeb2da6c68387", 585, 717)],
    [adobe("a5777eee-8c60-4cc3-8281-b034464db1de_rw_1920.jpg?h=86226d2b10f3d55a16d6f5fe5bbd1981", 1072, 1072)],
    [adobe("2ffb8eb4-36b7-43bc-9428-cc9d5c1dfeea_rw_1920.jpg?h=e1b0b40b97137aa1bd5f3bcef17f0506", 532, 532), adobe("cc6e05a3-488b-4264-9c14-2655d46fad22_rw_1920.jpg?h=d0d75b125447131dee78484a72f32cae", 532, 532)],
    [adobe("d24a03b4-814f-4ef2-8bec-e9b6ac7c9898_rw_1920.jpg?h=0b656a3f27a71bc6e242090ab6e2553d", 1072, 1072)],
    [adobe("85a6e6b7-ad83-4335-8809-9dea9c634b72_rw_1920.jpg?h=85d8f4d8aa76a76033fb18b069c014eb", 524, 531), adobe("a73d9fdd-7038-4648-a24e-5fae00540337_rw_1920.JPG?h=1bd7a26268329155688b1311136d6e20", 540, 531)],
    [adobe("96953ba1-6fd0-4658-9811-de239067178a_rw_1920.jpg?h=df23cf407eebf7e178008ab333e68031", 1072, 874)],
    [adobe("e7e76780-2295-4fb0-b89f-b0a959c9c96c_rw_1200.jpg?h=324ab19b511237e1a9e4c94f855bbe57", 1920, 1566)],
    [adobe("f05bddfc-0ef7-4f49-a1b3-e0ba1f48ea85_rw_1200.jpg?h=602675aed19c851fc8fa7a8cfb50d9f2", 1920, 1200)],
    [adobe("f5dfd6ef-8af1-4547-a0b6-e8edb9e2ff86_rw_1200.jpg?h=a7f1c3e82519273f458c2ff3f8d21726", 1920, 1080)],
    [adobe("10a1fd5b-18a1-415a-a42f-993bf0f94ab2_rw_1920.jpg?h=7d5094f2530c93e3415d13a8531212d4", 532, 532), adobe("ecc0d705-6e5d-4f2e-b907-8a3195f02f85_rw_1920.jpg?h=b60cdcfaa512392887d6a1345fc08f2a", 532, 532)],
    [adobe("a1362b3d-2f07-4a44-9874-fc0f0ac4efcd_rw_1920.jpg?h=0e104126a31e5faca5a0c7edeefca4f0", 536, 527), adobe("fe066f00-d8e4-4b61-8d84-2cc708810856_rw_1920.jpg?h=2dfd1c86c95226755e1789e24c190c45", 528, 528)],
    [adobe("57637ae5-d8be-42b2-a5f4-3847100e6f27_rw_1920.JPG?h=406bd82157c7aa7727f19f564db03379", 1072, 1055)],
    [adobe("a0e0c841-8c7d-47d6-9644-1a7c5b69b19c_rw_1920.JPG?h=7a76968dd1bdcd67a37be98e9142132b", 532, 524), adobe("87f8ed17-f031-4fe0-be2c-d38fc5f6468d_rw_1920.JPG?h=bb09f86678403a7de5f6140c6188fe06", 532, 524)],
    [adobe("e17b88e6-195c-4749-a09b-c8ebea7e8b39_rw_1920.jpg?h=2fcfa98b122d736b13a130af1d95fc69", 528, 527), adobe("57a81268-fe12-4d6a-902a-d6f80ee6437f_rw_1920.JPG?h=21c50645c5ad24c03694178cc85086a0", 536, 527)],
    [adobe("148fc4f3-4dbb-441e-93c0-545d14712d7c_rw_1920.JPG?h=9ad22bdac6b426429c440b4f9ead2350", 532, 524), adobe("35969639-daeb-496e-bef1-6fedb3be175a_rw_1920.jpg?h=cd9112fee6e4174f4bef0b77485f98f3", 532, 524)],
    [adobe("ef5f5496-3f00-4ff2-9312-093385850118_rw_1200.jpg?h=c7312ee50e846f1a0336a2df911fd72c", 1920, 1566)],
    [adobe("836f6979-0886-4824-9089-f712d9fc0637_rw_1200.jpg?h=b4c4929add4dcf1e73a2966d52d94d9c", 1920, 1566)],
    [adobe("1d65267a-81f9-4f08-b909-1c2b04225af8_rw_1920.jpg?h=c7c4f4334a3ae5d839eb653030c9a319", 528, 528), adobe("a81af171-9018-44a6-9061-e6f3f445717a_rw_1920.jpg?h=483b5efe7116f0663d7a99103e8eb7e3", 536, 527)],
    [adobe("4c9d53e5-4b2b-42d1-8170-a6d91b13700e_rw_1200.jpg?h=bec13dca5c0c494482062a961199a2f4", 1920, 1566)],
    [adobe("4a3dc7a7-a4c0-4c02-aa35-46273f0f1cba_rw_1920.jpg?h=af517b22d437b0d36b2260ce8eba3458", 1072, 1072)],
    [adobe("2ad1f24d-424e-4320-9e21-416c2f0b67aa_rw_1200.jpg?h=9760eb8320c72d1a002ad6ff8125721e", 1920, 1920)],
    [adobe("787aeac5-6f19-4582-b3b3-17712352ca91_rw_1920.jpg?h=f229c0b53917afe4f7ac76f56597e111", 532, 532), adobe("6f9a2c1d-d13f-4c72-99ce-353a695d4e60_rw_1920.jpg?h=d0175d6bd3547f099fe66fffe5c2bb27", 532, 532)],
    [adobe("d05e5e64-389b-463f-976e-6bf408ed948b_rw_1920.jpg?h=ccc28e71ffa315ecad1dc31c2bb72308", 528, 528), adobe("fc9bc570-7940-4906-ae94-9df16ef80d92_rw_1920.JPG?h=f8d84ce8a8f38035cce2da241a843a59", 536, 527)],
    [adobe("49d7b9f6-e9e5-4884-9eed-dc5833b3246c_rw_1920.JPG?h=20c7eae8fb002614c08462d610b3cd3a", 532, 355), adobe("517828aa-af96-4715-8f98-1b9b15252543_rw_1920.JPG?h=c3eacf67d1d087f0907c3cc8d39359f9", 532, 355)],
    [adobe("988a2368-0654-4216-9001-31818d79c3c6_rw_1200.jpg?h=45cd76093e25358980641526d997c4c2", 1920, 2354)],
    [adobe("cb7e164b-1244-4abf-865d-2822b21c3d1d_rw_1920.JPG?h=bdbd88e80f6cba413a95be6ee17ed03d", 532, 524), adobe("8d2a0b69-2c15-4d93-b886-bb56f2e94e23_rw_1920.JPG?h=526534a71769984eb625d51eea231597", 532, 524)],
    { gap: true },   /* ── 계절 바뀜: 여름 ── */
    [adobe("320f741f-3b7e-40f5-81e2-5aa481655bf6_rw_1200.jpg?h=8f92e7b12e32f39e5d212bfd003df4c6", 1540, 2047)],
    [adobe("aba55406-2580-4e90-8b6d-6153d499d196_rw_1200.jpg?h=76d41418cd351176d7a3f42ef548291b", 1920, 1308)],
    [adobe("7cad1e72-b9aa-49cb-8b9a-66236c5d1a8e_rw_1200.JPG?h=1a6ece54ea0b427da951216f39108b9e", 1920, 1891)],
    [adobe("1cae5726-0fc4-4be4-ab4f-a7345f0f2511_rw_1920.jpg?h=616ae12efc2e5c572dc2e82787211b7f", 737, 491), adobe("f502b338-dc08-42a9-abaf-11a25a18be25_rw_1920.jpg?h=96b03c21625d112393679e1b8b4a7cd7", 327, 490)],
    [adobe("fd02e1be-2f4d-47be-bdf0-aeed8491fd1d_rw_1920.jpg?h=0d547035bfbb8a8784b078e677175d47", 737, 491), adobe("fd786ea0-b7bc-49f6-9058-d5ee9af9b172_rw_1920.jpg?h=2cf448081f9bf72c586207bd580a292d", 327, 490)],
    [adobe("280c3693-6464-4bc7-8f2b-8a742b42f618_rw_1920.JPG?h=b3563a98c8e8183ff8bfa7a7acddba2f", 532, 524), adobe("3a8d13a0-409f-401f-959c-aa7a35d90253_rw_1920.JPG?h=bafd678242365a0f1053415defbe40ad", 532, 524)],
    [adobe("8fe3a8c1-1f59-4ba3-8e9b-081216ead50e_rw_1920.JPG?h=9af308a78f1f6f27b3d40e9ae00df187", 532, 524)],
    /* 경비원 (여름 복장) — 경비원 프로젝트에서 옮겨옴 */
    [adobe("12808afe-af3b-4452-aa3f-660b31ad5f06_rw_1920.jpg?h=8a34efa4dc0355bd56fb1b2a617f15fa", 1600, 1600), adobe("8e2ec4e2-02b7-44e2-b7d0-c081b0e7d7cf_rw_1920.JPG?h=41c5490eac8eb371c6324f81e4a03789", 1600, 1575)],
    [adobe("35ab5420-48e8-4489-8f4e-2c24fece9571_rw_1200.jpg?h=117d8fb49fe7fa0bdb05a935d4698963", 1855, 1855)],
    [adobe("92f16c8c-089c-4970-aa90-7423d48f058d_rw_1920.JPG?h=722b415150584695432c40e0041060eb", 532, 524), adobe("783ccef3-9acc-469f-bdb0-aa5251c55832_rw_1920.jpg?h=d81eb08352b07cf5395f935741d9d078", 532, 524), adobe("be183c33-7680-442a-8358-2813ed6316a6_rw_1920.jpg?h=b9985270c6307c8ce393ed7d3914fdca", 532, 524)],
    { gap: true },   /* ── 계절 바뀜: 여름과 가을의 경계 ── */
    [adobe("e315a10f-d283-4c27-8e4a-50f5dbb4b30c_rw_1920.jpg?h=6a8639054296db7d7c4fef250868f2b2", 262, 258), adobe("5bc247aa-d8c8-40e3-8b51-82e652a1632c_rw_1920.jpg?h=fed9e6f1befb4d7650703aed90833663", 262, 258), adobe("fcbc01f8-1cea-45dd-ac99-5dbb88f6036b_rw_1920.jpg?h=a66b070bc49f0c45dba23533d5d46d03", 262, 258), adobe("0c2d3391-e9ff-4ee7-9090-6c23cab73991_rw_1920.jpg?h=b931ce6490c9d03f65f5320a0385eb40", 262, 258)],
    [adobe("818457ea-d782-4fbb-871a-a07a8207cd8a_rw_1200.jpg?h=ae34cbd2609e055f8e2da56a3ea100ab", 1920, 1891)],
    [adobe("7bb039be-7a57-4783-b626-f153f7676b79_rw_1200.jpg?h=b59b5654522bde0389f7250894c8195b", 1920, 1891)],
    { gap: true },   /* ── 계절 바뀜: 봄 (Adobe 원래 구성) ── */
    [adobe("f31d8fd1-7c31-4aff-8adf-068d833fbcf4_rw_1920.jpg?h=2b55ba5e8183354d215f72c0ccee8ee7", 1072, 1608), adobe("9ecde623-be27-4180-a501-c8b4300c07d0_rw_1200.jpg?h=0cdae20b3649f0494eef281b74958489", 1920, 2880)],
    [adobe("ff4332ed-82bb-45c1-b87b-de7d5da0e59e_rw_1200.jpg?h=33a8fcbe6033d71f0169845bfb7417b0", 1920, 1280)],
    [adobe("be8f727a-ff22-4e3e-9696-5c17203785b7_rw_1920.jpg?h=490154e938dbfbea37cfdf61fe082683", 638, 425), adobe("5576cb9c-56a3-4785-bd8f-fdf04883af68_rw_1920.jpg?h=4e00830ad9420d7134be38c6068ee369", 426, 426)],
    [adobe("d0c5ef58-1d45-4328-b26a-bd824ac0eb8c_rw_1200.jpg?h=e0f9ecd286af8f51e63dde3654f5b2b7", 1920, 1280)],
    [adobe("f824d1a4-9106-46d7-bb44-feb8bbb9870d_rw_1200.jpg?h=57055e4e9ece110220d28fcaaf948c47", 1920, 1280)],
    [adobe("c38a60eb-62fa-4534-b755-b255aec0bba3_rw_1200.jpg?h=6a6fa3db97520bde7f3df2c5a3081d69", 1920, 2881), adobe("695f560e-018f-48aa-b316-af79a21d98f6_rw_1200.jpg?h=0d3b0c02c83347b8165f0c33cfb9ca40", 1920, 2880)],
    [adobe("73513643-4f2a-44aa-b23c-964cbc41fabb_rw_1920.jpg?h=177e5ae254b776575f06c53ba9d33439", 638, 425)],
    [adobe("ded9d890-8936-4703-a4a7-1a3bf958de89_rw_1200.jpg?h=b348be65e15e0162ae9527d6043f3f38", 1920, 1920)],
    [adobe("5a34be65-6a37-47a2-aa76-9a5407f0c0b1_rw_1200.jpg?h=0787d03b329fb6011b5cf071a7a4ccb6", 1920, 2880), adobe("3f493c28-951f-4ddc-b8b6-fbcb5a3241b5_rw_1200.jpg?h=a941c47991d401f97187b0c55c20142c", 1920, 2880), adobe("f202f266-6566-4972-b421-b93e82a67e35_rw_1200.jpg?h=28a52a40e8827a5c1f5d4398f271fe60", 1920, 2880)],   /* 벚꽃 내려다본 세로 3장 */
    [adobe("c01be281-99c6-4eba-b62f-934b87e98864_rw_1200.jpg?h=0b869d0ec631344691f0e135acc13587", 1920, 2880), adobe("c3c88087-a148-40f7-95ee-12f7e506d873_rw_1200.jpg?h=dd2071aff7faadac7a14c6f184da3416", 1920, 2880)],
    [adobe("8067fefb-5e68-44e3-be37-ba57a7a4b847_rw_1920.jpg?h=54bcdb9e0704101275a36820dd9bc711", 327, 490), adobe("c5c75157-aae9-4af1-9875-da845489dbea_rw_1920.jpg?h=15942af1e98ef4fff9d1ba7c9f1e4faf", 737, 491)],
    [adobe("5da0e69c-d776-48b6-8e7c-cd2ee410987a_rw_1200.jpg?h=adc6021d375ecd838cb512c7a9dedd5b", 1920, 1280)],
    [adobe("5b19482a-8f17-41a9-9c9c-cfd49e7c54fa_rw_1200.jpg?h=f496660c3c6ce6c6af015e97e23f28f9", 1840, 2301)],
    [adobe("2cf75b59-e932-424f-aef0-ea0d0f9e8ff3_rw_1200.jpg?h=a6c607a64faf57d41d18b7c53b5ec747", 1920, 1891)],
    /* ── 가을 (바탕화면 5단지 폴더, 주황+빨강 태그 25장) — 봄 벚꽃 사진 뒤 ── */
    { gap: true },   /* ── 계절 바뀜: 가을 (바탕화면 25장) ── */
    [img("r0003436.jpg", 6000, 4000)],
    [img("r0003454.jpg", 4062, 4062), img("r0003456.jpg", 4000, 4000), img("r0003475.jpg", 4000, 4000)],
    [img("r0003432.jpg", 4000, 6000), img("r0003510.jpg", 4000, 6000)],
    [img("r0003441.jpg", 6000, 4000), img("r0003469.jpg", 6000, 4000)],
    [img("r0003484.jpg", 4000, 4000), img("r0003521.jpg", 4000, 4000), img("r0003581.jpg", 4000, 4000)],
    [img("r0003496.jpg", 6000, 4000)],
    [img("r0003515.jpg", 4000, 6000), img("r0003517.jpg", 4000, 6000)],
    [img("r0003497.jpg", 6000, 4000), img("r0003530.jpg", 6000, 4000)],
    [img("r0003525.jpg", 4000, 6000), img("r0003555.jpg", 4000, 6000)],
    /* 경비실 안 — 네 장을 한 덩어리로 (2×2) */
    [img("r0003605.jpg", 4000, 4000), img("r0003607.jpg", 4000, 4000)],
    [img("r0003610.jpg", 4000, 4000), img("r0003612.jpg", 4000, 4000)],
    [img("r0003568.jpg", 4000, 6000), img("r0003588.jpg", 4000, 6000)],
    [img("r0003533.jpg", 6000, 3375)],
    { gap: true },   /* ── 계절 바뀜: 겨울 ── */
    [adobe("d67f8ef0-d5d8-4e21-8f0f-99badd75a5a7_rw_1200.jpg?h=054efeb8226500d803218b5bf86e482c", 1920, 1280)],
    [adobe("97851c1d-5f8c-429c-9cdb-0221a0e4d391_rw_1920.jpg?h=48d25077668894a5edd9e2636224f232", 709, 531), adobe("f4c9e915-6636-4818-8507-67237b53774f_rw_1920.jpg?h=0b3d2649cf160b60c250b3bce9e29763", 354, 532)],
    [adobe("09ff999c-397b-4c45-b4bb-4cd970754246_rw_1920.jpg?h=5abc40ca78b8c7f30e782e7a9e388147", 638, 425), adobe("d23a289b-574d-4d12-985f-1ab9a2c3bf3a_rw_1920.jpg?h=d01ff5af9edf239f9f2ce99f72b966fc", 426, 426)],
    [adobe("dafb490b-8fe4-43d8-af18-7437a5f36b62_rw_1920.jpg?h=8739fdc0894cc4a59f9ae89b557bf06e", 1072, 857)],
    [adobe("7e2e7811-04f3-45e7-9ab7-1458f00a75c9_rw_1920.jpg?h=89f8e62312184771729275da4aea0a1e", 694, 555), adobe("3305234d-6572-482b-a7fb-90640ebd1a68_rw_1920.jpg?h=fa0505b75e7867ddfac973c1856b3448", 370, 555)],
    [adobe("9c7450e5-65e6-4284-b7b4-d8181e4de1ef_rw_1200.jpg?h=a67725705c841b5c17bfc20f93e0f0b5", 1920, 1080)],
    [adobe("3904b213-a128-48b9-a60a-317bf64761c9_rw_1200.jpg?h=02c2f99b30a0c76686e41c62f12edd86", 1920, 1280)],
    [adobe("1d8ce0fd-59cc-418c-8ba7-18853448bfb8_rw_1920.jpg?h=e3f9f057c3882035899372bbcb352157", 677, 541), adobe("4c56958a-c738-48f7-a19f-533e7e4ee0c3_rw_1920.jpg?h=ce4a38f0a09c0acff8d6ce28c3a459b9", 387, 541)],
    [adobe("f863e0c2-3985-4864-b2e0-ad81ab126e55_rw_1200.jpg?h=ff4063931f58fb898ec2ec5542469e51", 1920, 1280)],
    [adobe("b9b72a3f-1382-4cc4-bcca-399403377af0_rw_1920.jpg?h=ffcf3b03a5da1e4a50a9b96cb4eb056e", 532, 425), adobe("55f88a76-ecd5-4a1f-8912-a553437de5b1_rw_1920.jpg?h=61a4effe27aa76b1c6a4ae98ba466443", 532, 425)],
    [adobe("eb725c82-a71a-4064-b7e1-d8d713f507f8_rw_1200.jpg?h=527996afc048ac2aa12b07d6a03a826b", 1920, 1280)],
    [adobe("f143298e-afa0-49af-90d6-18c6d9f2046e_rw_1920.jpg?h=8ba47311b04f3851dad3fb586042c231", 366, 244), adobe("1360505e-81ea-401d-b92e-ca48f0fe4326_rw_1920.jpg?h=ba101d5f659fabed8317fb894e028263", 163, 244), adobe("41e911b3-b9c1-4bd6-ac42-7005854d10a6_rw_1920.jpg?h=69a730e752f636606173cdae47d1066a", 343, 244), adobe("8a07f7d1-029c-450f-92d6-daa4d9872c36_rw_1920.jpg?h=fb9a1b6511649b624abf52883f581186", 175, 244)],
    [adobe("de1b3688-89ea-4779-baef-cd906e95fe41_rw_1920.jpg?h=2af376e1b4461508dd158f68642a3f56", 422, 281), adobe("745863f1-9b44-4b82-8444-16fa7804028c_rw_1920.jpg?h=a3604ca82489c43e3dcf1e6ced98f04f", 282, 282), adobe("048d1fc5-1f61-4578-b97d-a8ac001f8e17_rw_1920.jpg?h=fe1da139c04b25547f4c12e8415f872b", 352, 281)],
    [adobe("084e1b94-9984-4170-8cc4-637ebbce6790_rw_1920.jpg?h=b66b0361030f957acf2ed82bab8cc575", 1072, 714)],
    [adobe("8b5bcd85-75d2-469f-9424-e695886d972e_rw_1200.jpg?h=69d1e9baed4e5d6799162661b22f417e", 1920, 1080)],
    [adobe("1b162fb6-12ba-427c-b38c-9a26fb041625_rw_1920.jpg?h=ec3b2a87d753d60ec5fc1a5aa1b13b1c", 532, 425), adobe("c8cfe249-4fd7-48d7-8454-a1a6f28ceac4_rw_1920.jpg?h=c1c3deaa849c8eced11fd31c2d5a0997", 532, 425)],
    [adobe("f3823fc5-01c2-466e-b8d8-39884915caf8_rw_1920.jpg?h=e5e1e6d519b20716308f8fb7bb5ad27f", 580, 386), adobe("786ab02e-d42c-4817-801d-6abbe7a6ce74_rw_1920.jpg?h=e4ae5dca2ab671733dafae05c1e271a2", 484, 387)],
    [adobe("4fa5aaad-1318-4ef8-aca8-468960fd700b_rw_1920.jpg?h=a63802d971da67c73879a55a16a64216", 580, 386), adobe("db3e40f3-5f4f-41cc-8c7a-4f9d8bfdc01f_rw_1920.jpg?h=60bd6c4a6677e60303d1b8760c7a893a", 484, 387)],
    [adobe("f6ae0547-8d79-443b-a343-1d41c81f09d9_rw_1920.jpg?h=7fc042dec637d977733fb6315bb53868", 444, 296), adobe("53b6aec3-1987-4b1e-8957-3a2ce23cf9e8_rw_1920.jpg?h=9cfc556629aef3688123194a07b08f4a", 414, 295), adobe("2a171b85-03d7-453d-a29f-ca29271c5886_rw_1920.jpg?h=3b01b998759f473c71b38211514ef361", 196, 295)],
    [adobe("3974b2c4-2b21-4ffc-9d46-111cb93db8bc_rw_1200.jpg?h=c27879655d734cdc1faf2968d8ef214b", 1920, 1080)],
    [adobe("ace8bb85-6de4-47e8-8d8e-664be0cab2e3_rw_1200.jpg?h=6f2fd288fa49d6823dd305482750a7d1", 1920, 1280)],
    [adobe("98404949-c6d7-4bdc-aa56-4752ea0ae6cd_rw_1920.jpg?h=658150531eb703f8702617b18b44ff76", 1072, 857)],
    [adobe("d140b3ae-2735-4309-9eb7-6cc6ce6a3837_rw_1920.jpg?h=185e50749fd366bb5ff8585f75793a00", 1072, 714)],
    [adobe("bbbcdb95-bf5b-4c10-aaaf-df5ac8484b39_rw_1200.jpg?h=a5e444066befc8cbd782d89df78cb0e5", 1920, 1280)]
  ],
};

/* 샘플 프로젝트 (picsum) — 상업사진 실제 작업이 들어오면 교체 */
const SAMPLES = [
  { slug: "spring-lookbook", title: "spring lookbook", year: 2026, category: "commercial", tags: ["brand visual", "portraits"], client: "brand a", desc: "봄 시즌 룩북. 자연광 스튜디오에서 촬영했습니다.",
    cover: pic("cm01", 900, 1200), images: [pic("cm01", 1600, 1067), pic("cm01b", 900, 1200), pic("cm01c", 900, 1200), pic("cm01d", 1600, 1067)] },
  { slug: "quiet-morning", title: "quiet morning", year: 2026, category: "personal", tags: ["landscape"], client: "series — quiet", desc: "",
    cover: pic("ps01", 1200, 800), images: [pic("ps01", 1600, 1067), pic("ps01b", 1600, 1067), pic("ps01c", 900, 1200), pic("ps01d", 900, 1200)] },
  { slug: "still-objects", title: "still objects", year: 2026, category: "commercial", tags: ["product", "still life"], client: "brand b", desc: "",
    cover: pic("cm02", 1000, 1000), images: [pic("cm02", 1200, 1200), pic("cm02b", 900, 1200), pic("cm02c", 900, 1200)] },
  { slug: "dining-room", title: "dining room", year: 2026, category: "commercial", tags: ["space", "editorial"], client: "magazine c", desc: "",
    cover: pic("cm03", 900, 1250), images: [pic("cm03", 1600, 1067), pic("cm03b", 900, 1200), pic("cm03c", 900, 1200), pic("cm03d", 1600, 1067)] },
  { slug: "seoul-5am", title: "seoul, 5am", year: 2025, category: "personal", tags: ["city"], client: "series — city", desc: "",
    cover: pic("ps02", 900, 1200), images: [pic("ps02", 900, 1200), pic("ps02b", 900, 1200), pic("ps02c", 1600, 1067)] },
  { slug: "studio-visit", title: "studio visit", year: 2025, category: "commercial", tags: ["editorial", "portraits"], client: "magazine d", desc: "",
    cover: pic("cm04", 1200, 800), images: [pic("cm04", 1600, 1067), pic("cm04b", 900, 1200), pic("cm04c", 900, 1200)] },
  { slug: "the-gallery-shop", title: "the gallery shop", year: 2025, category: "commercial", tags: ["space", "brand visual"], client: "studio e", desc: "",
    cover: pic("cm05", 900, 1100), images: [pic("cm05", 1600, 1067), pic("cm05b", 1600, 1067), pic("cm05c", 900, 1200), pic("cm05d", 900, 1200)] },
  { slug: "shoreline", title: "shoreline", year: 2025, category: "personal", tags: ["landscape"], client: "series — quiet", desc: "",
    cover: pic("ps03", 900, 1200), images: [pic("ps03", 1600, 1067), pic("ps03b", 900, 1200), pic("ps03c", 900, 1200)] },
  { slug: "table-for-two", title: "table for two", year: 2024, category: "commercial", tags: ["food", "brand visual"], client: "brand f", desc: "",
    cover: pic("cm06", 1100, 1100), images: [pic("cm06", 1200, 1200), pic("cm06b", 900, 1200), pic("cm06c", 900, 1200)] },
  { slug: "afternoon-light", title: "afternoon light", year: 2024, category: "personal", tags: ["city"], client: "series — city", desc: "",
    cover: pic("ps04", 1200, 850), images: [pic("ps04", 1600, 1067), pic("ps04b", 1600, 1067)] },
  { slug: "maker-portrait", title: "maker portrait", year: 2024, category: "commercial", tags: ["portraits"], client: "agency g", desc: "",
    cover: pic("cm07", 900, 1200), images: [pic("cm07", 900, 1200), pic("cm07b", 900, 1200), pic("cm07c", 1600, 1067)] },
  { slug: "night-walk", title: "night walk", year: 2023, category: "personal", tags: ["city"], client: "series — city", desc: "",
    cover: pic("ps06", 900, 1150), images: [pic("ps06", 900, 1200), pic("ps06b", 900, 1200), pic("ps06c", 1600, 1067)] },
];

/* 사이트에 보이는 순서: Adobe 'Work' 작업들(잠실 포함, 원래 순서) → 상업사진 샘플 */
const PROJECTS = [
  ...WORK.map(p => (p === "JAMSIL" ? JAMSIL : p)),
  ...SAMPLES.filter(p => p.category === "commercial"),
];

/* 함께한 클라이언트 (about 페이지) */
const CLIENTS = [
  "brand a", "brand b", "magazine c", "magazine d",
  "studio e", "brand f", "agency g", "brand h",
];
