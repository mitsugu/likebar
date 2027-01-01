// loader.js
const scripts = [
	"../image-unit.js"
];

scripts.forEach(src => {
  const script = document.createElement('script');
  script.src = src;
  // falseにすることで、前のファイルの読み込みと実行が終わってから次を実行する（順番保証）
  script.async = false;
  document.head.appendChild(script);
});

