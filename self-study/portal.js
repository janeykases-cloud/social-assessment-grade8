"use strict";
const assets = {"history-east-asia-map.jpg":"images/history-east-asia-map.jpg","history-newspapers.jpg":"images/history-newspapers.jpg","history-shanghai.jpg":"images/history-shanghai.jpg","history-soda.jpg":"images/history-soda.jpg","history-women.jpg":"images/history-women.jpg","geography-age.jpg":"images/geography-age.jpg","geography-busan.jpg":"images/geography-busan.jpg","geography-climate.jpg":"images/geography-climate.jpg","geography-festival.jpg":"images/geography-festival.jpg","geography-night.jpg":"images/geography-night.jpg","geography-terraces.jpg":"images/geography-terraces.jpg","geography-terrain.jpg":"images/geography-terrain.jpg","civics-referendum.jpg":"images/civics-referendum.jpg","civics-river.jpg":"images/civics-river.jpg","civics-yilan.jpg":"images/civics-yilan.jpg"};
const lessonMounts = {
"history": (root, location) => {
"use strict";

const stations = [
  {title:"誰能決定通商規則？", short:"開港與條約", stage:"投入", concept:"權力與主權", summary:"從上海街景回到戰爭、開港與條約。", color:"#4d8e87", tint:"#e3f1ed"},
  {title:"清朝和日本先改什麼？", short:"清日改革", stage:"聚焦", concept:"選擇與改革", summary:"比一比兩國都改了什麼，差在哪裡。", color:"#938552", tint:"#f3edda"},
  {title:"甲午戰爭影響了誰？", short:"東亞關係", stage:"組織", concept:"因果與關係變動", summary:"沿時間軸追蹤朝鮮、臺灣與列強。", color:"#6385a3", tint:"#e6edf5"},
  {title:"新事物如何改變生活？", short:"生活與遷移", stage:"遷移", concept:"交流與社會變遷", summary:"用生活史料與校慶案例練習判讀。", color:"#a3776a", tint:"#f7ece6"}
];

const lessonViews = {
  opening: [
    ["1840–1842｜鴉片戰爭", "英國想擴大對清朝貿易。英商販售鴉片帶來健康與白銀外流等問題，清廷派林則徐查禁。英國隨後出兵，清廷戰敗，簽訂《南京條約》，開放上海等五個通商口岸並割讓香港島。", "課本第 126 頁"],
    ["1853｜黑船事件", "美國軍艦抵達日本，要求開放。日本在壓力下逐步打開港口。清朝與日本都遇到武力施壓，接觸到的國家和事件經過各有差異。", "課本第 127 頁"],
    ["1850 年代後期–1860｜英法聯軍", "英國希望修約、擴大通商，清廷拒絕。英國與法國出兵，清廷在壓力下簽約並增開通商口岸，列強勢力由沿海深入內地。", "課本第 125、127 頁"]
  ],
  clauses: [
    ["協定關稅", "清廷訂定貨物進口的關稅，須和外國政府協議。改變的是貨物進口稅率由誰決定。"],
    ["領事裁判權", "享有此特權的外國人在清朝境內涉案時，由其國的領事依該國法律處理。改變的是由誰審理案件。"],
    ["租界", "通商口岸內有劃定的區域，外國人可居住與經商，後來形成有別於清廷一般管轄的管理方式。改變的是區域怎麼管理。"],
    ["片面最惠國待遇", "清廷後來給其他國家的新特權，已取得這項待遇的國家也能享有，而清廷沒有對等權利。改變的是貿易與外交優惠如何擴散。"]
  ],
  actors: [
    ["清朝", "甲午戰敗後簽《馬關條約》。之後還面對列強劃分勢力範圍的壓力，內部重新思考制度改革。", "課本第 134–135、145 頁"],
    ["日本", "明治維新建立新式軍隊並擴大國力，日本政府積極向外擴張。它和清朝因朝鮮問題交戰，戰後取得臺灣、澎湖，後又在日俄戰爭中獲勝。", "課本第 129、134、137 頁"],
    ["朝鮮", "朝鮮原先與清朝有藩屬關係。《馬關條約》使清廷承認朝鮮獨立。到 1910 年日本才正式併吞朝鮮，兩個時間點相隔十五年。", "課本第 134、143 頁"],
    ["臺灣與澎湖", "清廷在清法戰爭後更重視臺灣經營，1885 年臺灣建省。1895 年清廷戰敗後割讓臺灣、澎湖，兩地轉由日本統治。", "課本第 134、141 頁"],
    ["俄國與其他列強", "甲午戰爭後，俄國等列強加緊取得港灣租借或劃分勢力範圍。後來日俄為區域利益交戰，日方戰勝；清朝部分人士把戰果解讀為加快立憲的理由。", "課本第 134、137、145 頁"]
  ],
  aftermath: [
    ["1898｜戊戌變法", "光緒皇帝採納康有為、梁啟超等人的改革建議，例如裁撤冗員、設立京師大學堂。改革觸動既有利益，又遇到強烈反對，多數措施終止。"],
    ["1900–1901｜義和團、八國聯軍與和約", "列強擴張與地方教案等矛盾累積。義和團的排外行動與列強出兵使危機升級。清廷被迫簽《辛丑和約》，承擔鉅額賠款並允許外國派兵駐守北京使館。"],
    ["1901 年起｜庚子後新政", "清廷推動新政，在新政期間廢除科舉並發展新式教育。課本的新式學堂統計呈現 1907 到 1909 年間校數增加。"],
    ["1906–1911｜預備立憲", "1904–1905 年日俄戰爭後，清朝立憲呼聲升高。清廷從 1906 年起預備立憲，1911 年組成責任內閣，因成員配置遭批評為「皇族內閣」。"]
  ],
  evidence: [
    ["上海街景", "看得見：照片裡可觀察到臨水道路、車輛、船隻與成排建築。", "可以追問：交通與建築在哪些地方改變了？想知道當時居民是否都能使用新建設，還需要其他街區的照片或使用紀錄。"],
    ["《申報》與《萬國公報》", "看得見：報刊刊載商業消息、國際時事等內容。", "可以推論：報刊讓部分讀者接觸新的訊息，也讓知識分子發表意見。可查閱讀人口、發行量或報價，判斷消息傳播多廣。電報和郵政則幫助遠距傳遞訊息。"],
    ["婦女寓意畫", "看得見：1909 年刊出的圖畫用不同場景想像婦女角色的過去、現在與未來。", "可以推論：有人開始討論婦女走出家庭、婚姻自由等議題。可用不同地區的生活紀錄查證實際改變。"],
    ["荷蘭水廣告", "看得見：廣告推銷氣泡飲品。課本說明，荷蘭水早期是少量舶來品，在地商人學到製法後較能降低成本、擴大供應。", "可以追問：廣告顯示商家的推銷意圖。想知道哪些人真的買得起，可以另外查價格和工資。"]
  ]
};

const checkpoints = [
  ["某外國人在清朝境內涉案，案件卻交給他本國的領事處理。哪項條款改變了案件的管轄？",
    ["協定關稅","領事裁判權","設立通商口岸","片面最惠國待遇"], 1,
    "題幹的關鍵是「由誰審理」。領事裁判權改變司法管轄，協定關稅則關乎進口稅率。"],
  ["哪一項比較最符合課本的改革資料？",
    ["清朝與日本都沒有改變軍事方式。","日本主要引進軍艦，清朝主要設立國會。","兩國都發展軍事與交通，日本還建立憲法、國會與新式國民教育制度。","兩國都在 1860 年代廢除科舉。"], 2,
    "清日都改軍事與交通。明治維新也推動憲法、國會和新式教育，改革涉及較多制度層面。"],
  ["哪一項最能說明《馬關條約》對臺灣與朝鮮造成的不同影響？",
    ["臺澎被清廷割讓給日本，清廷則承認朝鮮獨立。","臺澎與朝鮮都在 1895 年被日本正式併吞。","臺澎在條約中建省，朝鮮成為清朝藩屬。","朝鮮被清廷割讓，臺灣則獲清廷承認獨立。"], 0,
    "《馬關條約》改變臺澎的統治與清朝、朝鮮的關係。日本正式併吞朝鮮發生在 1910 年。"],
  ["校慶合作公司要求獨占販售並自行定價。哪項修改最直接保留校方與學生決定規則的空間？",
    ["由公司自行定價，只要求事後公告。","把獨占期限延長，請公司增加設備。","開放學生投票選設備顏色，其他權利維持原案。","由校方與學生代表共同訂出攤位費上限，也讓其他攤商有申請機會。"], 3,
    "費用上限保留共同決策，開放其他攤商申請能增加選擇。這兩項修改直接回應原案的定價權和獨占權。"]
];

const quiz = [
  [0,"英國希望擴大對清朝貿易，清廷查禁鴉片。兩項行動如何連到後來的戰爭？",
   ["清廷先以武力要求英國開港，英國反擊。","日本開港後要求清廷停止禁菸，引發中英衝突。","英國基於擴張貿易和維護利益選擇出兵，雙方衝突升高。","清廷透過《南京條約》查禁鴉片，英國因此出兵。"],2,
   "英國試圖擴大市場。清廷禁菸觸動英商利益，英國其後出兵，《南京條約》在戰敗後簽訂。","第 126 頁"],
  [0,"假如清廷要調整外國貨物進口稅，依約須和外國政府商定。這是哪項特權的影響？",
   ["協定關稅","領事裁判權","租界","片面最惠國待遇"],0,
   "關鍵是進口稅率須共同議定，清廷自行定稅的空間受到限制。","第 126、130 頁"],
  [0,"閱讀兩張戰事地圖，五口通商後的另一張圖出現長江沿岸的漢口等新增口岸。最能據此推論什麼？",
   ["清廷停止對外貿易。","通商口岸逐步全數移向日本。","口岸從內地縮回沿海。","列強通商與活動範圍由沿海伸向內地。"],3,
   "漢口位於內地的長江沿岸。增開這類口岸顯示活動範圍擴大。","第 126–127 頁"],
  [0,"哪一組正確配對外力施壓者與對象？",
   ["黑船事件：英法對清朝","黑船事件：美國對日本","英法聯軍：美國對日本","鴉片戰爭：俄國對日本"],1,
   "黑船事件是美國以軍艦對日本施壓。英法聯軍和鴉片戰爭的主要對象則是清朝。","第 126–127 頁"],
  [0,"甲國已有片面最惠國待遇。後來清廷讓乙國享有新的優惠。甲國最可能怎麼主張？",
   ["清廷已給乙國的新優惠，甲國也要適用。","請清廷收回所有外國通商權。","乙國要把自己的港口割讓給甲國。","清廷可自動在甲國取得等同優惠。"],0,
   "有此特權的甲國可要求適用清廷給其他國家的新優惠。片面表示清廷未取得對等權利。","第 130 頁"],
  [0,"哪一組最能用一前一後的證據說明「開港也改變了誰能管理部分事務」？",
   ["禁菸命令與黑船的船身顏色","火車速度與上海街上的車輛","五口通商與駐華領事取得部分案件的管轄權","日本成立國會與香港島的位置"],2,
   "五口通商說明口岸開放，領事裁判權則說明司法管轄的改變。兩者合在一起直接回應題意。","第 126、130 頁"],
  [1,"下列哪一項在自強運動與明治維新都可找到？",
   ["參照西方設國會","在本國全面推行預備立憲","廢除同一套科舉制度","發展新式軍事與鐵路"],3,
   "課本的兩張比較圖都列出軍事、交通。清廷和明治政府另有不同的政治與教育安排。","第 128–129 頁"],
  [1,"哪項措施最能用來解釋明治維新也改變了政府運作的規則？",
   ["改用新式軍艦","頒布憲法並成立國會","興建鐵路","翻譯外國書刊"],1,
   "憲法與國會直接規範政治權力及政府運作。其他選項著重設備、交通或知識傳入。","第 129 頁"],
  [1,"甲提議優先練兵與造船，乙提議改革考試、培育教師與專門人才。兩人對問題的主要判斷有何差異？",
   ["甲重軍事能力，乙重人才培育制度。","甲重關稅規則，乙重都市規畫。","甲重傳播廣告，乙重海上貿易。","甲重社會服飾，乙重海軍技術。"],0,
   "練兵與造船是軍事技術方向；考試、師範教育和專門人才屬教育與選才制度。","第 142 頁"],
  [1,"哪項說法同時說出自強運動的限制與成果？",
   ["主要改變憲政，也全面建立國會。","推動軍事更新，有助富強，於同一時期完成預備立憲。","偏重軍事技術且缺乏整體規畫，也建立外交機構並培養新人才。","主要由義和團推動，成果是歐洲列強退出通商口岸。"],2,
   "自強運動的改革重心與推行條件限制成效，外交與人才培育仍留下基礎。","第 128 頁"],
  [1,"從圖表中知道某項改革已提出裁撤冗員、設立大學堂，後來卻多數被取消。分析改革中止時，哪項資料最相關？",
   ["廣告上使用的字體","鐵路車站的營業時間","它國城市飲水的來源","有實權的官員如何應對，以及哪些人原有的利益受影響"],3,
   "改革能否推行與權力、資源和支持有關。戊戌變法觸及既有利益且受到反對。","第 135 頁"],
  [1,"有人用日俄戰爭的勝負說明「政治制度是唯一的勝負原因」。如何改進這個歷史解釋？",
   ["改稱戰爭結果只和開港早晚有關。","區分當時人士如何解讀戰果，再查軍事、資源等其他可能條件。","用一幅諷刺漫畫代替所有證據。","只要政府主張改革，就能推定戰場結果。"],1,
   "日俄戰爭促動清朝輿論，立憲是當時部分人士的解讀。要解釋勝負仍需考慮其他證據和因素。","第 137 頁"],
  [2,"甲午戰爭直接涉及哪一地區的利益與控制問題？",
   ["朝鮮","琉球","香港島","歐洲"],0,
   "清朝與日本因朝鮮問題爆發甲午戰爭。後續條約的影響才擴及臺澎等地。","第 134 頁"],
  [2,"依《馬關條約》，清廷對朝鮮與臺澎的承諾如何配對？",
   ["朝鮮割讓日本；臺澎取得獨立","兩地均在同一份條約中割讓日本","承認朝鮮獨立；割讓臺澎給日本","兩地繼續維持條約前的地位"],2,
   "清廷承認朝鮮獨立，並割讓臺灣、澎湖。日本對朝鮮的正式併吞在 1910 年。","第 134 頁"],
  [2,"哪個排序最能呈現清廷改革與國際危機的變化？",
   ["庚子後新政 → 戊戌變法 → 甲午戰敗 → 八國聯軍","戊戌變法 → 甲午戰敗 → 預備立憲 → 八國聯軍","八國聯軍 → 甲午戰敗 → 戊戌變法 → 庚子後新政","甲午戰敗 → 戊戌變法 → 八國聯軍 → 庚子後新政"],3,
   "依序是 1895 年甲午戰敗、1898 年戊戌變法、1900 年八國聯軍、1901 年啟動新政。","第 134–137 頁"],
  [2,"《馬關條約》後，列強租借港灣並劃分勢力範圍。這個變化最能說明什麼？",
   ["清廷開始恢復原有的朝貢體制。","列強利用清廷戰敗後的局勢，爭取在中國的據點與利益。","日俄合作把朝鮮歸還清朝。","清廷可以要求各國停止經商。"],1,
   "甲午戰後，列強加緊爭取港灣與勢力範圍，使清廷面臨瓜分危機。","第 134、145 頁"],
  [2,"哪項措施可以用來說明庚子後新政改變了人才培育與選拔方式？",
   ["開放上海等五口通商","承認朝鮮獨立","廢除科舉並發展新式學堂","允許日人在通商口岸設廠"],2,
   "清廷在新政期間廢除科舉並推動新式教育，人才培育與選拔管道因而改變。","第 137 頁"],
  [2,"1887 年的〈釣魚遊戲〉把朝鮮畫成魚。若要補足漫畫中未呈現的朝鮮人觀點，最適合找哪類資料？",
   ["朝鮮當時的報刊、外交文書或當事人記錄","畫家筆墨的製作方式","日本鐵路的票價表","晚清上海報館的廣告價目表"],0,
   "漫畫是畫家的觀點。朝鮮當時的文字、記錄或官方文件可補充當地當事人的聲音。","第 143 頁"],
  [2,"材料甲寫著「割讓臺灣、澎湖」，材料乙寫著「租借港灣、鐵路經營權」。最適當的比較是什麼？",
   ["兩份材料都只談商品關稅。","乙的租借一定等同正式轉移領土主權。","甲的割讓僅指短期借用交通設施。","甲涉及領土與統治移轉，乙應檢視租期及外國取得的管理或經營權。"],3,
   "判讀關鍵在權利範圍。割讓涉及領土移轉，租借則要回到條款查看期限和權利內容。","第 134、145 頁"],
  [3,"比較上海前後街景，可以辨認交通、道路和建築物的變化。若要確認「各區居民都受惠」，最需要補什麼證據？",
   ["同一張照片更高的解析度","不同區域居民使用建設的紀錄或調查","港口照片的色調比較","《南京條約》的條約名稱"],1,
   "兩張街景照只呈現取景範圍。不同區域的使用資料能讓我們比較受惠情形。","第 132–133、138 頁"],
  [3,"《申報》和《萬國公報》的出現，最能說明哪一種生活變化？",
   ["商業消息、國際時事與新觀念的傳播管道增加。","外國在華案件改由領事審理。","上海居民全都開始讀報。","書信和郵政立即被報紙取代。"],0,
   "報刊增加了接觸消息與交流觀點的管道。判斷讀者有多少仍需發行或閱讀紀錄。","第 139 頁"],
  [3,"課本說荷蘭水從昂貴的舶來品逐漸普及。哪個解釋最符合材料？",
   ["外商停止輸入，飲料立刻消失。","清廷限制買賣，因此市民更容易購買。","在地商人習得製法，降低成本、增加供應，較多人接觸到。","任何進口商品都會在相同時間內普及。"],2,
   "在地製作讓供應不完全依賴進口，成本下降也有利於普及。","第 140 頁"],
  [3,"1909 年的婦女寓意畫描繪當時人想像的女性生活變化。由這份材料最能支持哪個結論？",
   ["當時各地已普遍完成婦女權利的制度改革。","所有女性的家庭角色都在同一年改變。","外來飲料直接改變了婚姻選擇。","婦女角色與生活方式的變化已成為部分人關注的議題。"],3,
   "寓意畫呈現討論與想像。要判斷觀念落實到日常的程度，可以再找各地生活記錄。","第 139 頁"],
  [3,"校慶公司願意出設備，但要獨占販售並自行定價。哪個提案同時回應「價格」和「選擇」？",
   ["讓公司自行調整價格，但要求商品包裝更漂亮。","共同訂攤位費上限，並保留其他攤商可依相同規則申請的機會。","延長獨占期限，請公司增加設備。","把價格公告出來，仍由公司獨占及自行定價。"],1,
   "共同訂上限回應價格怎麼決定，開放申請保障不同攤商有參與機會。","生活遷移｜第 4 站"],
  [3,"把校慶合作案與戰敗後的條約相比，哪個說法有兼顧共通概念及情境差異？",
   ["兩者都是軍事戰敗後的決定。","兩者只涉及商品售價。","兩者都能問誰有決定權，但校方通常能拒絕合作，戰敗方受到軍事和外交壓力。","只要規則有文字，雙方的談判力量就相同。"],2,
   "「誰訂規則」可跨情境使用；是否能拒絕、替代選擇多不多，則要就各情境判斷。","生活遷移｜第 4 站"]
];

"use strict";

const storageKey = "late-qing-east-asia-l05-l06-v1";
const find = id => root.querySelector("#" + id);
const optionLetters = ["A", "B", "C", "D"];
const sourceImages = [
  [assets["history-shanghai.jpg"], 832, 424, "上海外灘的臨水街道、車輛、船隻與建築", "20 世紀初期上海 · 課本第 133 頁"],
  [assets["history-newspapers.jpg"], 461, 257, "《申報》及《萬國公報》版面", "《申報》與《萬國公報》 · 課本第 139 頁"],
  [assets["history-women.jpg"], 301, 296, "對女性生活過去、現在與未來的想像", "1909 年婦女寓意畫 · 課本第 139 頁"],
  [assets["history-soda.jpg"], 355, 462, "畫有瓶身和廣告文字的荷蘭水廣告", "荷蘭水廣告 · 課本第 140 頁"]
];
let data = readProgress();
let submittedQuestion = null;

function readProgress() {
  const empty = { completed: [], answers: [], reflection: "" };
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (!stored || typeof stored !== "object") return empty;
    const completed = Array.isArray(stored.completed)
      ? stored.completed.slice(0, stations.length).filter((item, i) => item === i)
      : [];
    const answers = Array.isArray(stored.answers)
      ? stored.answers.slice(0, quiz.length).filter(item => Number.isInteger(item) && item >= 0 && item < 4)
      : [];
    const reflection = typeof stored.reflection === "string" ? stored.reflection.slice(0, 800) : "";
    return { completed, answers, reflection };
  } catch {
    return empty;
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch {
    // In restricted browsing contexts, progress stays available for the current page session.
  }
}

function stationUrl(index) {
  return `#station-${index + 1}`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
}

function quizLinkLabel() {
  if (data.answers.length === quiz.length) return "查看檢核結果";
  return data.answers.length > 0 ? "繼續 25 題檢核" : "開始 25 題檢核";
}

function nextStudyLink() {
  return data.completed.length === stations.length
    ? `<a class="button light" href="#quiz">${quizLinkLabel()}</a>`
    : `<a class="button light" href="${stationUrl(data.completed.length)}">${data.completed.length ? `繼續第 ${data.completed.length + 1} 站` : "從第 1 站開始"}</a>`;
}

function showHome() {
  const route = stations.map((station, i) => {
    const finished = i < data.completed.length;
    const unlocked = i <= data.completed.length;
    const content = `<span class="route-index">${i + 1}</span><h3>${station.short}</h3><p>${station.summary}</p>
      <span class="status">${finished ? "已完成 · 可複習" : unlocked ? "可以開始" : "完成前一站後開放"}</span>`;
    const style = `style="--accent:${station.color};--tint:${station.tint}"`;
    const card = unlocked
      ? `<a class="route-card" ${style} href="${stationUrl(i)}">${content}</a>`
      : `<div class="route-card" ${style} aria-disabled="true">${content}</div>`;
    return `<li>${card}</li>`;
  }).join("");

  return `
    <section class="hero" aria-labelledby="page-title">
      <div class="hero-copy">
        <p class="hero-kicker">八年級歷史自學</p>
        <h1 id="page-title">從被迫開港<span>到東亞變局</span></h1>
        <p class="desc">一座港口的改變，如何牽動國家的選擇、臺灣的處境與城市居民的生活？</p>
        ${nextStudyLink()}
      </div>
      <figure class="hero-visual">
        <img src="${assets["history-shanghai.jpg"]}" width="832" height="424" alt="上海外灘臨水街道，畫面有船隻、車輛與成排建築">
        <figcaption>20 世紀初期上海 · 課本第 133 頁</figcaption>
      </figure>
    </section>
    <section aria-labelledby="route-title">
      <div class="route-head"><h2 id="route-title">你的學習路線</h2><p>已完成 ${data.completed.length}／${stations.length} 站</p></div>
      <ol class="route">${route}</ol>
    </section>
    <section class="band">
      <div><h2>學後檢核 · 25 題</h2><p>完成四站後，挑戰情境題與史料題。作答後可看解析、回顧答錯的題目。</p></div>
      ${data.completed.length === stations.length ? `<a class="button" href="#quiz">${quizLinkLabel()}</a>` : ""}
    </section>`;
}

function sidebar(active) {
  const links = stations.map((station, i) => {
    const number = i < data.completed.length ? '<span aria-label="已完成">✓</span>' : i + 1;
    const content = `<span class="number">${number}</span><span>${station.short}</span>`;
    return i <= data.completed.length
      ? `<a href="${stationUrl(i)}"${i === active ? ' aria-current="step"' : ""}>${content}</a>`
      : `<span class="blocked" title="完成前一站後開放">${content}</span>`;
  }).join("");
  return `<nav class="sidebar" aria-label="學習路線">
    <a class="home-link" href="#home">自學首頁</a>
    <p>學習進度 ${data.completed.length}／${stations.length} 站</p>
    <progress value="${data.completed.length}" max="${stations.length}" aria-label="學習進度"></progress>
    ${links}
    <a class="quiz-nav" href="#quiz"${active === "quiz" ? ' aria-current="page"' : ""}>學後檢核 · 25 題</a>
  </nav>`;
}

function layout(active, content) {
  return `<div class="layout">${sidebar(active)}<div class="study stack">${content}</div></div>`;
}

function switches(key, prompt) {
  const [first] = lessonViews[key];
  return `<div class="switcher" role="group" aria-label="${prompt}">
    ${lessonViews[key].map(([label], i) =>
      `<button type="button" data-view="${key}" data-index="${i}" aria-controls="read-${key}" aria-pressed="${i === 0}">${label}</button>`
    ).join("")}
  </div>
  <div class="reading" id="read-${key}" aria-live="polite">${reading(first, key, 0)}</div>`;
}

function reading([, ...paragraphs], key, index) {
  const description = paragraphs.map(line => `<p${line.startsWith("課本第") ? ' class="source"' : ""}>${line}</p>`).join("");
  if (key !== "evidence") return description;
  const [src, width, height, alt, caption] = sourceImages[index];
  return `<div class="evidence-grid"><figure><img class="evidence-photo" src="${src}" width="${width}" height="${height}" alt="${alt}">
    <figcaption class="source">${caption}</figcaption></figure><div>${description}</div></div>`;
}

function showLessonContent(index) {
  if (index === 0) return `
    <section class="panel">
      <h2>先觀察上海街景</h2>
      <div class="columns">
        <figure><img class="study-photo" src="${assets["history-shanghai.jpg"]}" width="832" height="424" alt="港口街邊有船隻、車輛與建築"><figcaption class="source">20 世紀初期上海 · 課本第 133 頁</figcaption></figure>
        <div class="fact"><h3>從畫面找線索</h3><p>找出兩樣可能和開港有關的景物，例如車輛、船隻或成排建築。接著想一想：這張照片能告訴我們誰決定港口的規則嗎？</p></div>
      </div>
    </section>
    <section class="panel">
      <h2>依時間閱讀三個事件</h2>
      <p>每點一個事件，就比較一次：哪個國家提出要求？哪個政府受到壓力？</p>
      ${switches("opening", "開港事件時間軸")}
    </section>
    <section class="panel">
      <h2>讀條款，找出誰有決定權</h2>
      <p>《南京條約》涉及五口通商與香港島割讓。後續條約再讓外國取得下列特權。點選條款，看看哪一種權力受到影響。</p>
      ${switches("clauses", "條約特權")}
      <p class="source">課本第 126、130 頁</p>
    </section>`;

  if (index === 1) return `
    <section class="panel">
      <h2>用同樣的三個問題，比較兩國</h2>
      <div class="table-wrap">
        <table aria-label="清日改革比較">
          <thead><tr><th scope="col">比較面向</th><th scope="col">清朝 · 自強運動</th><th scope="col">日本 · 明治維新</th></tr></thead>
          <tbody>
            <tr><th scope="row">軍事與交通</th><td>設立新式艦隊、鋪設鐵路。</td><td>建立新式軍隊、興建主要城市間的鐵路。</td></tr>
            <tr><th scope="row">教育與人才</th><td>派遣留學生，培養洋務人才。</td><td>建立新式教育制度，擴大國民接受教育的機會。</td></tr>
            <tr><th scope="row">政府運作</th><td>成立總理各國事務衙門，處理對外事務。</td><td>推進君主立憲，頒布憲法、成立國會。</td></tr>
          </tbody>
        </table>
      </div>
      <div class="notes"><strong>先找相同，再找不同。</strong> 兩國都修鐵路。比較教育和政府運作，哪一國改變的制度範圍更廣？</div>
      <p class="source">課本第 128–129 頁</p>
    </section>
    <section class="panel">
      <h2>從人物主張看改革的優先順序</h2>
      <p>先猜三人各想解決什麼問題，再展開比對。</p>
      <details><summary>李鴻章｜練兵、造船、製造武器</summary><p>先強化軍事與技術。這能改善裝備與防禦，但整體改革也要有資源、人才與推行者支持。</p></details>
      <details><summary>梁啟超｜改變考試、培養專門人才</summary><p>從教育與選才制度著手，讓國家培育不同領域所需的人才。</p></details>
      <details><summary>福澤諭吉｜從學習與個人獨立出發</summary><p>從思想與教育切入，把個人的獨立與國家富強連起來。</p></details>
      <p class="source">課本第 142 頁，人物主張摘要</p>
    </section>`;

  if (index === 2) return `
    <section class="panel">
      <h2>換個角色看同一場戰爭</h2>
      <p>清、日本因朝鮮問題在 1894 年交戰。改革影響兩國的能力，朝鮮問題則是兩國交戰的直接背景。點選角色，找出戰後關係怎麼變。</p>
      <div class="actor-grid">
        <figure><img id="east-asia-map" class="study-photo" src="${assets["history-east-asia-map.jpg"]}" width="362" height="436" alt="日本擴張示意圖，標出台灣、朝鮮、日本、清朝與琉球的位置">
          <figcaption class="source">日本擴張示意圖 · 課本第 134 頁</figcaption><button type="button" class="map-button" data-map-size aria-controls="east-asia-map" aria-expanded="false">放大地圖</button></figure>
        <div>${switches("actors", "東亞關係中的角色")}</div>
      </div>
      <div class="notes"><strong>讀圖提醒。</strong> 課本第 143 頁的法國漫畫把朝鮮畫成魚。它提供畫家對強國競逐的看法。想知道朝鮮人自己的立場，可以再找當時朝鮮的報刊與文書。</div>
    </section>
    <section class="panel">
      <h2>甲午戰敗之後，清廷遇到了什麼？</h2>
      <p>1895 年《馬關條約》也允許日本人在通商口岸設廠。之後，國內改革與列強施壓交錯發展。</p>
      ${switches("aftermath", "清末變局時間軸")}
      <p class="source">課本第 134–137、145 頁</p>
    </section>
    <section class="panel">
      <h2>用不同證據解釋關係改變</h2>
      <details><summary>《馬關條約》與列強租借港灣，權利範圍差在哪裡？</summary><p>臺澎被割讓後轉由日本統治。港灣或鐵路的租借，則要看條文的期限、管理權和經營權。閱讀時先找出外國取得了哪一種權利。</p></details>
      <details><summary>為什麼日俄交戰會影響清朝的立憲主張？</summary><p>清朝部分人士把日本戰勝俄國解讀為立憲成效，這種解讀增強了清廷內部的立憲呼聲。判斷戰爭勝負還能查軍事、戰略與資源等因素。</p></details>
    </section>`;

  return `
    <section class="panel">
      <h2>一份史料能告訴我們多少？</h2>
      <p>開港後，交通、照明、飲食、娛樂與消息傳播管道陸續改變。點選材料，分清楚「看得到的證據」和「還要查證的推論」。</p>
      ${switches("evidence", "清末生活史料")}
      <p class="source">課本第 132–133、138–140 頁</p>
    </section>
    <section class="panel">
      <h2>把「誰訂規則」用在校慶</h2>
      <div class="reading"><p>學校要辦校慶市集。一家公司願意免費提供設備，但希望由它決定攤位費，並取得唯一的販售權。</p></div>
      <label for="reflection"><strong>想一想。</strong> 如果你代表學生攤商，你會保留哪個好處、改寫哪條規則？（可選填）</label>
      <textarea id="reflection" maxlength="800" placeholder="我希望保留＿＿，但由＿＿一起決定＿＿。因為＿＿。">${escapeHtml(data.reflection)}</textarea>
      <details><summary>比較我和範例的想法</summary><p>我希望保留公司提供設備的好處，但攤位費上限應由校方和學生代表一起決定，其他攤商也能申請。校方還可拒絕合作或找別家，清廷在戰敗後簽約時則受到軍事與外交壓力。</p></details>
    </section>`;
}

function optionsHtml(options, selected = null, correct = null) {
  return options.map((label, i) => {
    const answered = selected !== null;
    const state = answered && i === correct ? " correct"
      : answered && i === selected ? " incorrect" : "";
    return `<label class="option${state}"><input type="radio" name="answer" value="${i}" required${i === selected ? " checked" : ""}${answered ? " disabled" : ""}>
      <span><strong>${optionLetters[i]}.</strong> ${label}</span></label>`;
  }).join("");
}

function showStation(index) {
  const station = stations[index];
  const [question, options] = checkpoints[index];
  const finished = index < data.completed.length;
  const next = index === stations.length - 1 ? "#quiz" : stationUrl(index + 1);
  const nextLabel = index === stations.length - 1 ? "前往 25 題檢核" : `前往第 ${index + 2} 站`;
  const lesson = `<header class="lesson-head">
    <p class="kicker">第 ${index + 1} 站 · ${station.stage} · ${station.concept}</p>
    <h1>${station.title}</h1><p>${station.summary}</p>
  </header>
  ${showLessonContent(index)}
  <section class="panel">
    <h2>過站練習</h2>
    <form data-check="${index}">
      <fieldset><legend>${question}</legend><div class="options">${optionsHtml(options)}</div></fieldset>
      <div class="feedback" id="checkpoint-feedback" role="status" tabindex="-1"></div>
      <div class="actions">
        <button type="submit" class="button outline">核對答案</button>
        ${finished ? `<a class="button" href="${next}">${nextLabel}</a>` :
          `<button type="button" class="button" data-finish="${index}" disabled>完成本站並${nextLabel}</button>`}
      </div>
    </form>
  </section>`;
  return layout(index, lesson);
}

function showQuizLocked() {
  return layout("quiz", `<header class="lesson-head"><p class="kicker">學後檢核</p><h1>完成四站，開啟 25 題</h1><p>接著完成第 ${data.completed.length + 1} 站，就能繼續下一步。</p></header>
    <section class="panel"><a class="button" href="${stationUrl(data.completed.length)}">前往第 ${data.completed.length + 1} 站</a></section>`);
}

function showQuiz() {
  if (data.completed.length < stations.length) return showQuizLocked();
  if (data.answers.length === quiz.length && submittedQuestion === null) return showResults();
  const index = submittedQuestion ?? data.answers.length;
  const [station, question, options, correct, explanation, source] = quiz[index];
  const answered = submittedQuestion !== null;
  const selected = answered ? data.answers[index] : null;
  const feedback = answered ? `<div class="feedback ${selected === correct ? "good" : "try"}" id="quiz-feedback" tabindex="-1">
    <strong>${selected === correct ? "答對了！" : `正確答案是 ${optionLetters[correct]}. ${options[correct]}`}</strong>
    <p>${explanation}</p><p class="source">複習線索 · ${source}</p></div>` : "";

  return layout("quiz", `<header class="lesson-head"><p class="kicker">四站學習完成</p><h1>學後檢核</h1><p>每題 4 分。選好並送出後，閱讀解析再進入下一題。</p></header>
    <section class="panel">
      <div class="quiz-meta"><strong>第 ${index + 1}／${quiz.length} 題</strong><span class="source">${stations[station].short}</span></div>
      <progress class="quiz-progress" value="${data.answers.length}" max="${quiz.length}" aria-label="作答進度"></progress>
      <form data-quiz="${index}">
        <fieldset><legend id="quiz-question" tabindex="-1">${question}</legend><div class="options">${optionsHtml(options, selected, correct)}</div></fieldset>
        ${feedback}
        <div class="actions">${answered
          ? `<button type="button" class="button" id="next-question">${index === quiz.length - 1 ? "看成績與複習提醒" : "下一題"}</button>`
          : '<button type="submit" class="button">送出答案</button>'}
        </div>
      </form>
    </section>`);
}

function showResults() {
  const correctTotal = quiz.filter((item, i) => item[3] === data.answers[i]).length;
  const categories = stations.map((station, n) => {
    const items = quiz.map((item, i) => ({ item, i })).filter(({ item }) => item[0] === n);
    const good = items.filter(({ item, i }) => item[3] === data.answers[i]).length;
    return `<li><div><a href="${stationUrl(n)}">${station.short}</a><strong>${good}／${items.length}</strong></div>
      <progress value="${good}" max="${items.length}" aria-label="${station.short}答對題數"></progress></li>`;
  }).join("");
  const corrections = quiz.map(([station, question, options, correct, explanation, source], i) => {
    const picked = data.answers[i];
    if (picked === correct) return "";
    return `<details><summary>第 ${i + 1} 題 · ${question}</summary>
      <p>你的答案：${optionLetters[picked]}. ${options[picked]}</p>
      <p><strong>正確答案：${optionLetters[correct]}. ${options[correct]}</strong></p>
      <p>${explanation}</p><p class="source">${source} · <a href="${stationUrl(station)}">回第 ${station + 1} 站複習</a></p></details>`;
  }).join("");

  return layout("quiz", `<header class="lesson-head"><p class="kicker">已作答 ${quiz.length} 題</p><h1>你的學習結果</h1>
      <p class="score"><strong>${correctTotal * 4}</strong><small>分／100 分</small></p><p>答對 ${correctTotal}／${quiz.length} 題。</p></header>
    <section class="panel"><h2>各主題答對題數</h2><p>點主題名稱可以回該站複習。</p><ul class="result-bars">${categories}</ul></section>
    <section class="panel quiz-review"><h2>錯題回顧</h2>
      ${corrections || "<p>全部答對。試著用這四個主題，向同學解釋從開港到清末的變化。</p>"}
      <div class="actions"><a class="button outline" href="#home">回到自學首頁</a><button class="button" type="button" id="restart-quiz">重新作答 25 題</button></div>
    </section>`);
}

function render(focus = false) {
  const hash = location.hash;
  const match = hash.match(/^#station-([1-4])$/);
  const index = match ? Number(match[1]) - 1 : null;
  if (index !== null && index > data.completed.length) {
    location.replace(stationUrl(data.completed.length));
    return;
  }
  root.innerHTML = index !== null ? showStation(index) : hash === "#quiz" ? showQuiz() : showHome();
  location.qualifyLinks(root);
  if (focus) {
    window.scrollTo(0, 0);
    root.focus({ preventScroll: true });
  }
}

function focusOn(id) {
  find(id)?.focus();
}

root.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const view = button.dataset.view;
  if (view) {
    const group = button.closest(".switcher");
    group.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    const index = Number(button.dataset.index);
    find(`read-${view}`).innerHTML = reading(lessonViews[view][index], view, index);
  }
  if (button.hasAttribute("data-map-size")) {
    const expanded = button.closest(".actor-grid").classList.toggle("expanded");
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "縮小地圖" : "放大地圖";
  }
  if (button.hasAttribute("data-finish") && !button.disabled) {
    const index = Number(button.dataset.finish);
    if (index === data.completed.length) {
      data.completed.push(index);
      saveProgress();
      location.hash = index === stations.length - 1 ? "#quiz" : stationUrl(index + 1);
    }
  }
  if (button.id === "next-question") {
    submittedQuestion = null;
    render();
    if (data.answers.length < quiz.length) focusOn("quiz-question");
    else {
      window.scrollTo(0, 0);
      root.focus({ preventScroll: true });
    }
  }
  if (button.id === "restart-quiz") {
    data.answers = [];
    submittedQuestion = null;
    saveProgress();
    render(true);
  }
});

root.addEventListener("input", event => {
  if (event.target.id === "reflection") {
    data.reflection = event.target.value;
    saveProgress();
  }
});

root.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.target;
  const submitted = new FormData(form).get("answer");
  if (submitted === null) return;
  const selected = Number(submitted);
  if (form.hasAttribute("data-check")) {
    const station = Number(form.dataset.check);
    const [, , correct, explanation] = checkpoints[station];
    const feedback = find("checkpoint-feedback");
    const isCorrect = selected === correct;
    feedback.className = `feedback ${isCorrect ? "good" : "try"}`;
    feedback.innerHTML = `<strong>${isCorrect ? "答對了，可以前往下一步。" : "再試一次，先看這個線索。"}</strong><p>${explanation}</p>`;
    const next = form.querySelector("[data-finish]");
    if (next) next.disabled = !isCorrect;
    feedback.focus();
  }
  if (form.hasAttribute("data-quiz") && submittedQuestion === null) {
    const index = Number(form.dataset.quiz);
    if (index !== data.answers.length) return;
    data.answers.push(selected);
    submittedQuestion = index;
    saveProgress();
    render();
    focusOn("quiz-feedback");
  }
});


        return {
          render,
          progress() {
            return {
              completed: data.completed.length,
              stations: stations.length,
              answered: data.answers.length,
              questions: quiz.length,
              correct: quiz.filter((question, index) => question[3] === data.answers[index]).length
            };
          }
        };
        },
"geography": (root, location) => {
"use strict";

const stations = [
  {title:"同在東北亞，冬天為何不同？",short:"位置・地形・氣候",stage:"投入",concept:"位置與空間分布",summary:"定位日本群島與朝鮮半島，從地形和氣候圖解讀差異。",color:"#388084",tint:"#e2f2f0"},
  {title:"人們怎麼把自然條件變成生活方法？",short:"農業・生活文化",stage:"聚焦",concept:"環境與調適",summary:"比較梯田、漁業、泡菜與溫突，找出人們回應環境的做法。",color:"#688553",tint:"#eaf1e2"},
  {title:"港灣、資源和政策如何影響經濟？",short:"產業・區域比較",stage:"組織",concept:"區位與產業發展",summary:"比較日本、南韓、北韓的產業路徑，練習以圖判讀。",color:"#6286a4",tint:"#e6eff7"},
  {title:"產業遇到挑戰，地方可以怎麼選？",short:"挑戰・地方遷移",stage:"遷移",concept:"變遷與取捨",summary:"分析高齡化、產業集中與文化觀光，再設計宜蘭小旅行。",color:"#ac7956",tint:"#f7ecdf"}
];

const lessonViews = {
  land: [
    ["日本群島","四大島由北向南是北海道、本州、四國、九州。山地廣，人口多集中在沿海平原，例如東京所在的關東平原。","位在環太平洋火山地震帶，板塊交會使地震和火山活動頻繁；部分海底地震可能引發海嘯，地熱也提供溫泉資源。"],
    ["朝鮮半島","半島向南伸入海中，西臨黃海，東側與日本群島隔海。半島地勢整體北高南低，北部有高原，太白山脈偏東，西南沿海有較多平原。","地圖上可以用北部蓋馬高原和南部金堤一帶作對照。平原有利耕作與聚居；城市位置也受交通等其他條件影響。"]
  ],
  weather: [
    ["海陸位置","圖上由西向東比較天津、首爾、仙台：年降水量依序是 605、1,233、1,380 毫米，年溫差依序是 30.3、28.3、23.8°C。","在這組資料中，越接近海洋影響較大的地區，年降水量越多、年溫差越小。日本四面環海，黑潮也影響沿岸氣候。"],
    ["緯度與地勢","日本南北跨距長，北海道緯度高，冬季較冷、較長；較低緯的九州相對暖溼。","半島北部冬季較寒長，同時受到較高緯度與較高地勢的影響。半島南部較暖溼。"],
    ["季風與迎風坡","冬季西北季風越過日本海補充水氣，遇山抬升，冬季容易在部分迎風山區下雪。","立山的雪牆可用「冬季風向 → 經過海洋 → 迎風抬升」來解釋。日本夏秋也可能受颱風影響。"]
  ],
  adaptations: [
    ["梯田與集約農業","日本平地有限，部分丘陵坡地修築梯田；集約農業在有限土地上投入較多勞力、設備或技術，提高產量或品質。","以課本的日本丸山千枚田與臺灣貢寮為例，維護良好的水梯田除了種稻，也能蓄水、減緩逕流並保存農業文化。"],
    ["漁業與魚料理","日本四面環海，鄰近西北太平洋漁場，曲折海岸與寒暖流交會等條件有利漁業。","居民把漁獲加工、運銷與入菜，環境資源因此和市場、餐桌文化連在一起。"],
    ["泡菜與溫突","朝鮮半島冬季寒冷，新鮮蔬菜來源較受季節限制。人們利用發酵保存蔬菜，泡菜成為共同的飲食傳統。","溫突把爐灶熱量傳到地板下，使室內暖和。泡菜回應食物保存，溫突回應保暖，分別解決不同的生活需求。"],
    ["文化交流","日本、朝鮮半島、臺灣可見部分共同的文化影響，如日韓傳統建築的飛簷、斗栱等特徵。","交流也會產生地方特色。例如日本把外來的歐姆蛋做法與米飯結合成蛋包飯。可從歷史交流解釋這類做法。"]
  ],
  economy: [
    ["日本｜進口原料、出口產品","礦產與能源多需進口，臨海的工業區可利用港口進出貨物。日本以技術勞工和研發生產汽車、電子儀器、電玩等產品。","在高工資與勞力不足下，部分勞力密集生產移往海外，日本國內加強研發、自動化與科技照護，也有臺日合作的熊本晶圓廠案例。"],
    ["南韓｜從加工出口到高科技","戰後曾運用相對低廉的勞力發展加工出口，後來發展電子、汽車與高科技；大型財閥在產業規模化與拓展市場上有影響。","韓劇、音樂可帶動時裝、彩妝和拍攝地觀光。少數大型企業若占很重要的位置，其中一家公司遇到危機時，影響可能擴大。"],
    ["北韓｜有礦產，貿易仍受限制","煤、鐵資源提供重工業發展條件。政府投入大量資源發展國防工業，而民生工業優先性較低。","國際制裁與貿易受限也影響發展；仍有與中國的邊境貿易。比較時記得把原料、政策與外部貿易環境放在一起。"]
  ],
  challenges: [
    ["日本｜人口老化","課本圖示 1950 年老年人口占 5%，2024 年升至 29%；幼年人口比例由 35% 降至 11%。這些數字是課本的兩個時間點。","照護需求會增加，產業也須因應人力短缺。自動設備可分擔部分工作，遠距看診和外骨骼輔具則是回應照護需求的例子。"],
    ["南韓｜產業集中與居住負擔","大型企業有規模優勢，也可能使就業或供應鏈較依賴少數企業。南北長期對峙也帶來區域不確定性。","課本的首爾半地下屋案例提醒我們：地形、住宅政策、快速都市化與租金負擔會交互影響居住選擇。遇豪雨時，低樓層還可能面臨淹水。"],
    ["臺灣・日本・南韓｜文化往來","日本動漫和南韓影視音樂能結合觀光、周邊與地方商業。臺灣也可主動介紹自己的文化，例如京都文化祭以日文說明臺灣媽祖信仰。","想評估交流有沒有帶給地方長久效益，可以看旅客如何到達、誰提供導覽和商品、收益是否留在社區。"]
  ]
};

const checkpoints = [
  ["依課本圖，天津、首爾、仙台由西到東的年降水量增加、年溫差縮小。比較這組變化，哪個解釋最合理？",
   ["由西向東海拔一定逐步升高。","由西向東，海洋影響大致增強。","三地的緯度差異足以解釋全部變化。","三地同屬溫帶季風氣候，所以數據應該相同。"],1,
   "先用數據確定變化方向，再連回位置。島嶼一側受海洋調節較明顯，這組比較呈現降水較多、年溫差較小。"],
  ["朝鮮半島北部冬季寒長、平地較少。關於耕作和生活，哪項解釋最完整？",
   ["北部生長季較長，因而較能複作。","南北都有泡菜文化，可以判定兩地耕作條件相同。","北部耕作季較短；泡菜則是回應冬季蔬菜供應的長期做法，南北都有這項傳統。","北部礦產較多，因此冬天可以在戶外種植更多蔬菜。"],2,
   "耕作季反映緯度與地勢；泡菜文化還和食物保存技術及共同的生活歷史有關。"],
  ["北韓有煤、鐵，南韓的礦產較少。為什麼兩地仍走向不同的經濟發展？",
   ["需要把資源、政策選擇與進出口條件一起比較。","礦產多的一方一定比較富裕。","因為同在半島，兩地的經濟條件應相同。","夜間影像的亮度可以直接算出兩地的所得差。"],0,
   "北韓的礦產有助重工業，但政策與貿易限制影響經濟；南韓則從加工出口逐步發展高科技。"],
  ["宜蘭一個有梯田的社區希望增加收入，也想維護田埂與耕作。哪個方案最能同時照顧兩個目標？",
   ["將梯田全部鋪成遊覽車停車場。","只在假日開放不限人數的遊客進田拍照。","把全部經費投入廣告，等觀光人數增加再討論復耕。","由農家帶領小團導覽與季節農事體驗，把部分費用用於維護梯田。"],3,
   "小團體驗讓農家提供服務並增加收入，也能把部分收益回到農地保養。方案同時考慮觀光和環境維護。"]
];

const quiz = [
  [0,"從地圖由北向南巡覽日本四大島，哪個順序正確？",
   ["本州、北海道、四國、九州","北海道、九州、四國、本州","北海道、本州、四國、九州","本州、四國、北海道、九州"],2,
   "北海道在最北，往南是本州、四國和九州。用地圖的方位確認順序。","L02-1 第 56–57 頁"],
  [0,"兩學生想解釋日本地震、火山活動較頻繁，最應查閱哪一份資料？",
   ["板塊邊界與火山地震帶分布圖","年降水量分布圖","主要工業區分布圖","農業人口統計圖"],0,
   "日本位於環太平洋火山地震帶，板塊交會的位置可解釋地震與火山活動。","L02-1 第 56–57 頁"],
  [0,"在朝鮮半島地形圖上，若要找較有利大面積耕作且人口較密集的平原，優先查看哪裡？",
   ["半島北部的蓋馬高原","半島東側的太白山脈山區","半島北側的長白山高處","半島西南沿海"],3,
   "半島北高南低，太白山脈偏東。西南沿海較多平原，較利耕作與聚居。","L02-1 第 56–57 頁"],
  [0,"圖上天津、首爾、仙台的年溫差分別為 30.3、28.3、23.8°C。哪句確實讀出了資料？",
   ["三地年溫差越向東越大。","三地年溫差由天津到仙台逐步縮小。","首爾的年溫差比天津、仙台都小。","仙台年均溫最低，所以年溫差也最大。"],1,
   "30.3 大於 28.3，28.3 大於 23.8。年溫差與年均溫是不同的指標。","L02-1 第 59 頁圖 2-1-10"],
  [0,"日本一個山區冬季經常積雪。圖示冬季風先跨過日本海再迎面吹向山坡，哪個因果最合適？",
   ["冬季風經海面補充水氣，迎風坡抬升冷卻，容易下雪。","夏季風由太平洋來，造成當年冬天直接降雪。","海拔降低使氣溫下降，因此谷地一定比山腰雪多。","年溫差較大就會下雪，迎風位置不影響。"],0,
   "讀圖要連結季節、風向、水氣和地形。冬季風跨海後到迎風坡抬升，有利降雪。","L02-1 第 58–59 頁"],
  [0,"北海道與九州都屬日本群島，北海道冬季通常較冷、較長。哪一項最能解釋這個南北差異？",
   ["兩地四面環海，所以冬溫沒有差異。","北海道離赤道較近，冬季陽光較弱。","北海道緯度較高，冬季日照與太陽高度條件較不利於升溫。","九州位在半島北部高原，海洋調節較強。"],2,
   "北海道在較高緯度，九州較低緯，這有助解釋兩地冬季差異。","L02-1 第 58 頁"],
  [1,"某村平地少，居民修築梯田，使用灌溉設備和細緻管理提高稻米品質。最貼近這個案例的概念是什麼？",
   ["粗放牧業","都市服務業","港口轉運","集約農業"],3,
   "有限土地上增加管理、技術或設備投入，提高品質或單位面積產出，是集約農業思考。","L02-1 第 60、63 頁"],
  [1,"下列哪組最能連起日本的自然條件和漁產加工？",
   ["山多 → 耕地增加 → 漁業擴大","環海、鄰近漁場 → 漁獲可供應市場 → 發展加工與魚料理","煤鐵豐富 → 冶煉增加 → 形成近海漁場","冬季積雪 → 新鮮漁獲無法流通 → 魚料理必然消失"],1,
   "環海、寒暖流交會等提供漁業條件，人們再以捕撈、加工與運銷發展產業和料理。","L02-1 第 60 頁"],
  [1,"比較朝鮮半島南北，哪一組條件較能解釋南部一般較有利耕作、可有較多收穫次數？",
   ["緯度較低、平原較廣，暖季條件較有利。","緯度較高、冬季較長，平原較少。","地勢普遍較高，因此農作物生長更快。","南北飲食相近，因此耕作季一定相同。"],0,
   "較低緯和較廣平原有利南部耕作。北部仍須同時考慮技術與糧食貿易條件。","L02-1 第 61 頁"],
  [1,"泡菜與溫突都能看出人們回應冬季環境的方式。它們分別解決哪一種問題？",
   ["增加冬季作物產量；減少住宅淹水","改善室內取暖；延長蔬菜保存","延長蔬菜保存；讓室內地板供暖","節省漁船燃料；減少農田缺水"],2,
   "泡菜用發酵保存蔬菜，溫突把熱量傳到地板下。兩者各自回應冬季的不同需要。","L02-1 第 61 頁"],
  [1,"日本蛋包飯將外來的歐姆蛋料理與米飯結合。這個例子最能說明什麼？",
   ["緯度決定每個地方的料理做法。","原有的飲食必須先消失，才會接觸外來文化。","只有本地食材才能形成地方文化。","人們會調整外來元素，使它成為在地飲食的一部分。"],3,
   "這是文化傳入後在地化的例子。影響生活文化的因素也包括人與地方之間的往來。","L02-1 第 60、62 頁"],
  [1,"社區想保留坡地水梯田以減緩豪雨時的逕流，哪個做法直接利用了梯田的功能？",
   ["拆除田埂，讓雨水迅速沿坡流下。","維護各層田埂與蓄水構造，分段暫留雨水。","用水泥封住所有田面，加速排到同一出口。","關閉梯田所有排水孔，在任何雨勢下都不管理水位。"],1,
   "維護良好的水梯田可分層滯蓄雨水、減緩地表逕流。仍須依現地條件管理水位和田埂。","L02-1 第 63 頁"],
  [2,"日本工業區多分布在沿海，哪個理由最能同時說明進口與出口？",
   ["港口讓原料能源海運進口，也便於製成品運往海外。","沿海地區普遍擁有足夠礦產，所以不需進口。","沿海氣溫較低，因此汽車需要在碼頭組裝。","只有靠海才能雇用技術勞工。"],0,
   "日本多仰賴進口能源與原料。海運能降低大量貨物進出成本，使部分工業在港口附近聚集。","L02-2 第 65–66 頁"],
  [2,"一間日本企業把部分需要大量人力的組裝移到海外，在國內保留研發。什麼情況最能解釋這樣的分工？",
   ["國內勞力充足、工資下降，研發也沒有需求。","公司希望停止所有跨國貿易與合作。","國內工資較高且缺工，企業用跨地區分工並維持技術優勢。","原料與產品都必須在同一國完成才能獲利。"],2,
   "高工資及勞力不足讓部分企業調整生產地點，國內仍可專注高技術與高附加價值工作。","L02-2 第 67 頁"],
  [2,"北韓有煤、鐵等重工業資源，民生工業和貿易卻受到限制。哪一項分析最完整？",
   ["以礦藏多寡即可預測人民收入。","只看地圖上是否有港灣，就能推算全部貿易。","夜間較暗，因此可以確定沒有任何工業。","礦產提供原料，國防優先的政策與國際貿易限制也影響發展。"],3,
   "具備資源只是條件之一。政策的資源配置與市場、貿易限制會改變實際成果。","L02-2 第 70 頁"],
  [2,"南韓以加工出口起步，後來發展電子零件、汽車等產品。這反映了哪種轉變？",
   ["從高科技逐步退回以耕作為主。","由運用較低成本的勞動力，進一步投入技術與研發。","以煤鐵進口取代加工與出口。","由文化觀光完全取代實體商品出口。"],1,
   "加工出口是早期路徑；電子和汽車等發展顯示技術投入和產業升級。","L02-2 第 71–72 頁"],
  [2,"一家大企業接單減少，許多供應商與員工也受到影響。這個情境最適合解釋哪個區域經濟議題？",
   ["港灣是否潮差過大","寒暖流交會使魚群聚集","產業集中於少數大型企業，企業危機可能擴散","文化交流使料理在地化"],2,
   "當就業與供應鏈依賴少數企業，這些企業的變動較可能牽動其他廠商和勞工。","L02-2 第 71–72 頁"],
  [2,"夜間衛星影像顯示同一張圖中南韓的亮區較多。哪句有效區分觀察與解釋？",
   ["可觀察夜間燈光分布差異；要解釋原因，可再查用電、人口與產業資料。","較亮的一方每個人的收入都一定較高。","可直接用數出亮點的方式計算各國 GDP。","較暗的區域都沒有居民或工業活動。"],0,
   "影像提供亮度與分布的線索。所得、用電、人口和活動原因須用相關資料交叉查證。","L02-2 第 70 頁圖 2-2-15"],
  [2,"同學從課本看到臺灣企業和日本企業合作，在熊本設晶圓廠。這個例子最能說明什麼？",
   ["只要臨海，所有產業都會採相同分工。","跨國合作只發生在文化和觀光。","研發與製造一定全由同一國負責。","臺灣與日本可藉企業合作連結科技製造與供應鏈。"],3,
   "設廠合作是跨地區產業連結的一個實例，可用來討論技術、供應與市場如何合作。","L02-2 第 67 頁圖 2-2-6"],
  [3,"依課本日本人口組成圖，老年人口比例從 1950 年的 5% 增至 2024 年的 29%。哪一個方案最直接對應人口結構變化帶來的照護需求？",
   ["只增加港口能停靠的貨輪數。","發展照護輔具與遠距服務，並支援照護人力。","全面停止人力密集產業的國際合作。","增加動漫授權，取代照護服務。"],1,
   "人口老化常帶動照護需求。輔具、遠距服務與人力支援可改善照護能力。","L02-2 第 67 頁"],
  [3,"遊客看韓劇後去拍攝地，還購買當地品牌商品。哪些產業串連最明顯？",
   ["影視內容、地方觀光與商品行銷","發電、養殖與冶鐵","造船、地下住宅與灌溉","汽車運輸、礦產開採與製鋼"],0,
   "影視能增加拍攝地知名度，也可連動商品與地方消費，形成新的文化產業價值。","L02-2 第 68、71 頁"],
  [3,"首爾有居民選擇租金較低的半地下屋。哪組資料最能同時分析「為何入住」與「豪雨有何風險」？",
   ["國際遊客來源與航空票價","社區夜間光點與各地電影票房","住戶所得和租金負擔、住屋高程與歷次淹水紀錄","產業出口總額與主要港口船班"],2,
   "租金與所得說明負擔能力；高程和淹水紀錄補足環境風險的證據。","L02-2 第 73 頁"],
  [3,"臺灣團隊在京都文化祭放上日文說明，介紹臺灣媽祖信仰。這個例子的重點是什麼？",
   ["互動的兩地最後會形成完全相同的宗教習俗。","跨地文化往來只靠外國文化傳進臺灣。","只要觀光客增加，就能推定在地收益平均分配。","臺灣也能主動把地方文化帶到海外，用說明與體驗促進理解。"],3,
   "文化交流可以雙向進行。日文介紹讓不同語言的參與者接觸臺灣地方文化。","L02-2 第 74–75 頁"],
  [3,"宜蘭社區想用農事與地方故事吸引旅客，也希望收益留在地方。哪個方案最符合這兩個目標？",
   ["讓外地公司複製相同活動，居民只提供場地。","由在地農家與店家共同規畫小團體驗、提供導覽，並公開收益分配。","設全區通用拍照牆，以拍照人數當作唯一指標。","把主要費用全用於遠地廣告，不蒐集社區意見。"],1,
   "在地農家和店家負責內容與服務，收益分配可被清楚檢查，兩個目標都有具體做法。","生活遷移｜第 4 站"],
  [3,"若想檢核地方小旅行是否可持續，哪組資料最適合一起使用？",
   ["社群貼文數與單日最大排隊人數","主持人的知名度與宣傳海報數量","在地店家收入變化、居民意見、活動後環境巡查紀錄","合作廠商的數量與活動前的天氣預報"],2,
   "營收、居民回饋和環境紀錄能分別檢核經濟效益、社區接受度與環境負擔。","生活遷移｜第 4 站"]
];

"use strict";

const storageKey = "northeast-asia-geography-l02-v1";
const find = id => root.querySelector("#" + id);
const optionLetters = ["A", "B", "C", "D"];
let data = readProgress();
let submittedQuestion = null;

function readProgress() {
  const empty = { completed: [], answers: [], reflection: "" };
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (!stored || typeof stored !== "object") return empty;
    const completed = Array.isArray(stored.completed)
      ? stored.completed.slice(0, stations.length).filter((item, i) => item === i)
      : [];
    const answers = Array.isArray(stored.answers)
      ? stored.answers.slice(0, quiz.length).filter(item => Number.isInteger(item) && item >= 0 && item < 4)
      : [];
    const reflection = typeof stored.reflection === "string" ? stored.reflection.slice(0, 800) : "";
    return { completed, answers, reflection };
  } catch {
    return empty;
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch {
    // In restricted browsing contexts, progress stays available for the current page session.
  }
}

function stationUrl(index) {
  return `#station-${index + 1}`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
}

function quizLinkLabel() {
  if (data.answers.length === quiz.length) return "查看檢核結果";
  return data.answers.length > 0 ? "繼續 25 題檢核" : "開始 25 題檢核";
}

function nextStudyLink() {
  return data.completed.length === stations.length
    ? `<a class="button light" href="#quiz">${quizLinkLabel()}</a>`
    : `<a class="button light" href="${stationUrl(data.completed.length)}">${data.completed.length ? `繼續第 ${data.completed.length + 1} 站` : "從第 1 站開始"}</a>`;
}

function showHome() {
  const route = stations.map((station, i) => {
    const finished = i < data.completed.length;
    const unlocked = i <= data.completed.length;
    const content = `<span class="route-index">${i + 1}</span><h3>${station.short}</h3><p>${station.summary}</p>
      <span class="status">${finished ? "已完成 · 可複習" : unlocked ? "可以開始" : "完成前一站後開放"}</span>`;
    const style = `style="--accent:${station.color};--tint:${station.tint}"`;
    const card = unlocked
      ? `<a class="route-card" ${style} href="${stationUrl(i)}">${content}</a>`
      : `<div class="route-card" ${style} aria-disabled="true">${content}</div>`;
    return `<li>${card}</li>`;
  }).join("");

  return `
    <section class="hero" aria-labelledby="page-title">
      <div class="hero-copy">
        <p class="hero-kicker">八年級地理自學</p>
        <h1 id="page-title">山海之間<span>讀懂東北亞</span></h1>
        <p class="desc">同樣山多、臨海，日本、南韓與北韓為何走向不同的生活與產業？</p>
        ${nextStudyLink()}
      </div>
      <figure class="hero-visual">
        <img src="${assets["geography-busan.jpg"]}" width="920" height="532" alt="釜山港的船塢、起重機與城市沿著山腳和岸線分布">
        <figcaption>南韓釜山港 · 課本第 65 頁</figcaption>
      </figure>
    </section>
    <section aria-labelledby="route-title">
      <div class="route-head"><h2 id="route-title">你的學習路線</h2><p>已完成 ${data.completed.length}／${stations.length} 站</p></div>
      <ol class="route">${route}</ol><p class="route-thinking">每一站都用這個順序推理：先找位置與條件，再解釋人的選擇，最後評估影響。</p>
    </section>
    <section class="band">
      <div><h2>學後檢核 · 25 題</h2><p>完成四站後，挑戰情境題與史料題。作答後可看解析、回顧答錯的題目。</p></div>
      ${data.completed.length === stations.length ? `<a class="button" href="#quiz">${quizLinkLabel()}</a>` : ""}
    </section>`;
}

function sidebar(active) {
  const links = stations.map((station, i) => {
    const number = i < data.completed.length ? '<span aria-label="已完成">✓</span>' : i + 1;
    const content = `<span class="number">${number}</span><span>${station.short}</span>`;
    return i <= data.completed.length
      ? `<a href="${stationUrl(i)}"${i === active ? ' aria-current="step"' : ""}>${content}</a>`
      : `<span class="blocked" title="完成前一站後開放">${content}</span>`;
  }).join("");
  return `<nav class="sidebar" aria-label="學習路線">
    <a class="home-link" href="#home">自學首頁</a>
    <p>學習進度 ${data.completed.length}／${stations.length} 站</p>
    <progress value="${data.completed.length}" max="${stations.length}" aria-label="學習進度"></progress>
    ${links}
    <a class="quiz-nav" href="#quiz"${active === "quiz" ? ' aria-current="page"' : ""}>學後檢核 · 25 題</a>
  </nav>`;
}

function layout(active, content) {
  return `<div class="layout">${sidebar(active)}<div class="study stack">${content}</div></div>`;
}

function switches(key, prompt) {
  const [first] = lessonViews[key];
  return `<div class="switcher" role="group" aria-label="${prompt}">
    ${lessonViews[key].map(([label], i) =>
      `<button type="button" data-view="${key}" data-index="${i}" aria-controls="read-${key}" aria-pressed="${i === 0}">${label}</button>`
    ).join("")}
  </div>
  <div class="reading" id="read-${key}" aria-live="polite">${reading(first)}</div>`;
}

function reading([, ...paragraphs]) {
  return paragraphs.map(line => `<p>${line}</p>`).join("");
}

function lessonFigure(src, width, height, alt, caption) {
  const figureId = "figure-" + String(width) + "x" + String(height);
  const canZoom = width >= 600 && height > 250;
  return `<figure class="atlas-figure">
    <div class="atlas-scroll" id="${figureId}"><img src="${src}" width="${width}" height="${height}" alt="${alt}"></div>
    <figcaption class="source">${caption}</figcaption>
    ${canZoom ? `<button type="button" class="figure-button" data-zoom="${figureId}" aria-controls="${figureId}" aria-expanded="false">放大圖表</button>` : ""}
  </figure>`;
}

function showLessonContent(index) {
  if (index === 0) return `
    <section class="panel">
      <h2>先在地圖上找到兩個區域</h2>
      <p>東北亞位在亞洲東北部，大致位於中緯度。從亞洲大陸向東看，先找到朝鮮半島，再跨海找日本群島。看圖例判斷高度，試著找出日本本州的關東平原，以及半島西南部的平原。</p>
      ${lessonFigure(assets["geography-terrain.jpg"], 812, 548, "東北亞地形圖，以色帶呈現高度，標出日本群島、朝鮮半島、主要山地和平原", "圖 2-1-1｜東北亞地形圖 · 課本第 56 頁")}
      ${switches("land", "比較兩個地形區")}
    </section>
    <section class="panel">
      <h2>讀值後再解釋氣候</h2>
      <p>東北亞大致屬溫帶季風氣候，四季分明。三張氣候圖的柱狀高度代表每月降水量，曲線代表每月平均氣溫。先比較兩項數值，再找出造成差異的環境條件。</p>
      ${lessonFigure(assets["geography-climate.jpg"], 637, 257, "天津、首爾、仙台三地的月均溫曲線與降水量柱狀圖", "圖 2-1-10 氣候圖節錄 · 課本第 59 頁")}
      <div class="table-wrap"><table aria-label="三地氣候數值">
        <thead><tr><th scope="col">由西向東</th><th scope="col">天津</th><th scope="col">首爾</th><th scope="col">仙台</th></tr></thead>
        <tbody><tr><th scope="row">年降水量（mm）</th><td>605</td><td>1,233</td><td>1,380</td></tr>
        <tr><th scope="row">年溫差（°C）</th><td>30.3</td><td>28.3</td><td>23.8</td></tr></tbody>
      </table></div>
      ${switches("weather", "解釋氣候的三種條件")}
    </section>`;

  if (index === 1) return `
    <section class="panel">
      <h2>從環境條件推回人的選擇</h2>
      ${lessonFigure(assets["geography-terraces.jpg"], 786, 250, "日本三重縣坡地上的丸山千枚田，水田分層排列", "圖 2-1-20 節錄｜日本丸山千枚田 · 課本第 63 頁")}
      <p>先想一想：照片裡的水田為什麼一層一層分布？點選案例，找出「地方條件、遇到的需求、居民的做法」。</p>
      ${switches("adaptations", "生活調適案例")}
      <p class="source">課本第 60–63 頁</p>
    </section>
    <section class="panel">
      <h2>半島南北，哪些相同？哪些不同？</h2>
      <div class="table-wrap"><table aria-label="朝鮮半島農業南北比較">
        <thead><tr><th scope="col">比較面向</th><th scope="col">北部</th><th scope="col">南部</th></tr></thead>
        <tbody>
          <tr><th scope="row">農業條件</th><td>高原多、冬季寒長，平地少，作物生長季較短。</td><td>緯度較低，平原較廣，較可能有多次收穫。</td></tr>
          <tr><th scope="row">其他影響</th><td>生產技術與貿易條件也會影響糧食能否取得。</td><td>人口消費及畜牧飼料需求，也使部分農產品仍須進口。</td></tr>
        </tbody>
      </table></div>
      <div class="notes"><strong>共同的生活做法</strong>　南北都有製作泡菜的傳統。共享的文化也與歷史及地方往來有關。</div>
      <p class="source">課本第 61 頁</p>
    </section>`;

  if (index === 2) return `
    <section class="panel">
      <h2>讀出港口和工業的連結</h2>
      <p>看首頁的釜山港照片，再想想日本橫濱港出口汽車的例子。港口如何讓工廠取得製造所需，也讓貨物賣到海外？</p>
      <ol class="geo-flow" aria-label="臨海工業與海運的流程">
        <li>原料與能源<br><strong>經港口進口</strong></li>
        <li>工業區<br><strong>加入技術與研發</strong></li>
        <li>汽車與電子產品<br><strong>經海運出口</strong></li>
      </ol>
      <p class="source">課本第 65–67 頁</p>
    </section>
    <section class="panel">
      <h2>比較日本、南韓、北韓</h2>
      <p>每切換一個地區，就問一次：有什麼資源？選擇發展哪些產業？有哪些貿易與政策條件？</p>
      ${switches("economy", "比較日本、南韓、北韓的經濟路徑")}
      <p class="source">課本第 66–72 頁</p>
    </section>
    <section class="panel">
      <h2>夜間燈光告訴我們什麼？</h2>
      <div class="media-split">
        ${lessonFigure(assets["geography-night.jpg"], 300, 309, "朝鮮半島夜間衛星影像，半島南部亮點較密集，半島北部較少", "圖 2-2-15｜課本第 70 頁")}
        <div><p>先說一項從圖中直接觀察到的差異，再寫出一項你想另外查證的原因。</p>
          <details><summary>核對我的觀察與推論</summary><p>圖中半島南部的亮點較密集。要知道差異與人口、用電或產業活動的關係，還要比對人口分布、電力供應與產業統計。</p></details>
        </div>
      </div>
    </section>`;

  return `
    <section class="panel">
      <h2>有了發展，也會遇到新的課題</h2>
      <p>比較高齡化、產業集中與文化跨國交流。每讀一個案例，就判斷哪一種方案能回應問題，以及還有哪些值得觀察的影響。</p>
      ${switches("challenges", "發展挑戰與交流案例")}
      <div class="columns media-row">
        ${lessonFigure(assets["geography-age.jpg"], 454, 378, "日本人口組成圖，老年人口比例在 1950 年為 5%，2024 年為 29%", "圖 2-2-4｜日本人口組成 · 課本第 67 頁")}
        ${lessonFigure(assets["geography-festival.jpg"], 322, 191, "京都新寶島文化祭海報以圖案呈現臺灣和日本的生活特色", "圖 2-2-25｜京都新寶島文化祭 · 課本第 75 頁")}
      </div>
      <p class="source">課本第 67–68、71–75 頁</p>
    </section>
    <section class="panel">
      <h2>把東北亞案例用在宜蘭小旅行</h2>
      <div class="reading"><p>假設宜蘭一個社區有水梯田、擅長種稻的農家與一段雨天易滑的步道。村民想增加收入，也希望維持耕作與生活品質。你會怎麼設計半天行程？</p></div>
      <label for="reflection"><strong>寫下你的方案（可選填）</strong></label>
      <textarea id="reflection" maxlength="800" placeholder="我們用＿＿吸引旅客。遇到下雨就＿＿。可以用＿＿檢視農家和環境是否受益。">${escapeHtml(data.reflection)}</textarea>
      <details><summary>看一個兼顧觀光與社區的做法</summary><p>以農家帶領的小團導覽和季節農事為主，由旅客分時參與。下雨改成室內米食體驗，降低步道路滑風險。收集農家收入與居民回饋，也記錄活動後田埂是否受損。</p></details>
    </section>`;
}

function optionsHtml(options, selected = null, correct = null) {
  return options.map((label, i) => {
    const answered = selected !== null;
    const state = answered && i === correct ? " correct"
      : answered && i === selected ? " incorrect" : "";
    return `<label class="option${state}"><input type="radio" name="answer" value="${i}" required${i === selected ? " checked" : ""}${answered ? " disabled" : ""}>
      <span><strong>${optionLetters[i]}.</strong> ${label}</span></label>`;
  }).join("");
}

function showStation(index) {
  const station = stations[index];
  const [question, options] = checkpoints[index];
  const finished = index < data.completed.length;
  const next = index === stations.length - 1 ? "#quiz" : stationUrl(index + 1);
  const nextLabel = index === stations.length - 1 ? "前往 25 題檢核" : `前往第 ${index + 2} 站`;
  const lesson = `<header class="lesson-head">
    <p class="kicker">第 ${index + 1} 站 · ${station.stage} · ${station.concept}</p>
    <h1>${station.title}</h1><p>${station.summary}</p>
  </header>
  ${showLessonContent(index)}
  <section class="panel">
    <h2>過站練習</h2>
    <form data-check="${index}">
      <fieldset><legend>${question}</legend><div class="options">${optionsHtml(options)}</div></fieldset>
      <div class="feedback" id="checkpoint-feedback" role="status" tabindex="-1"></div>
      <div class="actions">
        <button type="submit" class="button outline">核對答案</button>
        ${finished ? `<a class="button" href="${next}">${nextLabel}</a>` :
          `<button type="button" class="button" data-finish="${index}" disabled>完成本站並${nextLabel}</button>`}
      </div>
    </form>
  </section>`;
  return layout(index, lesson);
}

function showQuizLocked() {
  return layout("quiz", `<header class="lesson-head"><p class="kicker">學後檢核</p><h1>完成四站，開啟 25 題</h1><p>接著完成第 ${data.completed.length + 1} 站，就能繼續下一步。</p></header>
    <section class="panel"><a class="button" href="${stationUrl(data.completed.length)}">前往第 ${data.completed.length + 1} 站</a></section>`);
}

function showQuiz() {
  if (data.completed.length < stations.length) return showQuizLocked();
  if (data.answers.length === quiz.length && submittedQuestion === null) return showResults();
  const index = submittedQuestion ?? data.answers.length;
  const [station, question, options, correct, explanation, source] = quiz[index];
  const answered = submittedQuestion !== null;
  const selected = answered ? data.answers[index] : null;
  const feedback = answered ? `<div class="feedback ${selected === correct ? "good" : "try"}" id="quiz-feedback" tabindex="-1">
    <strong>${selected === correct ? "答對了！" : `正確答案是 ${optionLetters[correct]}. ${options[correct]}`}</strong>
    <p>${explanation}</p><p class="source">複習線索 · ${source}</p></div>` : "";

  return layout("quiz", `<header class="lesson-head"><p class="kicker">四站學習完成</p><h1>學後檢核</h1><p>每題 4 分。選好並送出後，閱讀解析再進入下一題。</p></header>
    <section class="panel">
      <div class="quiz-meta"><strong>第 ${index + 1}／${quiz.length} 題</strong><span class="source">${stations[station].short}</span></div>
      <progress class="quiz-progress" value="${data.answers.length}" max="${quiz.length}" aria-label="作答進度"></progress>
      <form data-quiz="${index}">
        <fieldset><legend id="quiz-question" tabindex="-1">${question}</legend><div class="options">${optionsHtml(options, selected, correct)}</div></fieldset>
        ${feedback}
        <div class="actions">${answered
          ? `<button type="button" class="button" id="next-question">${index === quiz.length - 1 ? "看成績與複習提醒" : "下一題"}</button>`
          : '<button type="submit" class="button">送出答案</button>'}
        </div>
      </form>
    </section>`);
}

function showResults() {
  const correctTotal = quiz.filter((item, i) => item[3] === data.answers[i]).length;
  const categories = stations.map((station, n) => {
    const items = quiz.map((item, i) => ({ item, i })).filter(({ item }) => item[0] === n);
    const good = items.filter(({ item, i }) => item[3] === data.answers[i]).length;
    return `<li><div><a href="${stationUrl(n)}">${station.short}</a><strong>${good}／${items.length}</strong></div>
      <progress value="${good}" max="${items.length}" aria-label="${station.short}答對題數"></progress></li>`;
  }).join("");
  const corrections = quiz.map(([station, question, options, correct, explanation, source], i) => {
    const picked = data.answers[i];
    if (picked === correct) return "";
    return `<details><summary>第 ${i + 1} 題 · ${question}</summary>
      <p>你的答案：${optionLetters[picked]}. ${options[picked]}</p>
      <p><strong>正確答案：${optionLetters[correct]}. ${options[correct]}</strong></p>
      <p>${explanation}</p><p class="source">${source} · <a href="${stationUrl(station)}">回第 ${station + 1} 站複習</a></p></details>`;
  }).join("");

  return layout("quiz", `<header class="lesson-head"><p class="kicker">已作答 ${quiz.length} 題</p><h1>你的學習結果</h1>
      <p class="score"><strong>${correctTotal * 4}</strong><small>分／100 分</small></p><p>答對 ${correctTotal}／${quiz.length} 題。</p></header>
    <section class="panel"><h2>各主題答對題數</h2><p>點主題名稱可以回該站複習。</p><ul class="result-bars">${categories}</ul></section>
    <section class="panel quiz-review"><h2>錯題回顧</h2>
      ${corrections || "<p>全部答對。試著用一張地圖和一個案例，向同學解釋東北亞的人們如何利用環境、發展產業。</p>"}
      <div class="actions"><a class="button outline" href="#home">回到自學首頁</a><button class="button" type="button" id="restart-quiz">重新作答 25 題</button></div>
    </section>`);
}

function render(focus = false) {
  const hash = location.hash;
  const match = hash.match(/^#station-([1-4])$/);
  const index = match ? Number(match[1]) - 1 : null;
  if (index !== null && index > data.completed.length) {
    location.replace(stationUrl(data.completed.length));
    return;
  }
  root.innerHTML = index !== null ? showStation(index) : hash === "#quiz" ? showQuiz() : showHome();
  location.qualifyLinks(root);
  if (focus) {
    window.scrollTo(0, 0);
    root.focus({ preventScroll: true });
  }
}

function focusOn(id) {
  find(id)?.focus();
}

root.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const view = button.dataset.view;
  if (view) {
    const group = button.closest(".switcher");
    group.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    const index = Number(button.dataset.index);
    find(`read-${view}`).innerHTML = reading(lessonViews[view][index]);
  }
  if (button.dataset.zoom) {
    const image = find(button.dataset.zoom);
    const expanded = image.classList.toggle("expanded");
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "恢復原尺寸" : "放大圖表";
    if (expanded) {
      image.tabIndex = 0;
      image.setAttribute("aria-label", "可水平捲動的圖表");
      image.setAttribute("role", "region");
    } else {
      image.scrollLeft = 0;
      image.removeAttribute("tabindex");
      image.removeAttribute("aria-label");
      image.removeAttribute("role");
    }
  }
  if (button.hasAttribute("data-finish") && !button.disabled) {
    const index = Number(button.dataset.finish);
    if (index === data.completed.length) {
      data.completed.push(index);
      saveProgress();
      location.hash = index === stations.length - 1 ? "#quiz" : stationUrl(index + 1);
    }
  }
  if (button.id === "next-question") {
    submittedQuestion = null;
    render();
    if (data.answers.length < quiz.length) focusOn("quiz-question");
    else {
      window.scrollTo(0, 0);
      root.focus({ preventScroll: true });
    }
  }
  if (button.id === "restart-quiz") {
    data.answers = [];
    submittedQuestion = null;
    saveProgress();
    render(true);
  }
});

root.addEventListener("input", event => {
  if (event.target.id === "reflection") {
    data.reflection = event.target.value;
    saveProgress();
  }
});

root.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.target;
  const submitted = new FormData(form).get("answer");
  if (submitted === null) return;
  const selected = Number(submitted);
  if (form.hasAttribute("data-check")) {
    const station = Number(form.dataset.check);
    const [, , correct, explanation] = checkpoints[station];
    const feedback = find("checkpoint-feedback");
    const isCorrect = selected === correct;
    feedback.className = `feedback ${isCorrect ? "good" : "try"}`;
    feedback.innerHTML = `<strong>${isCorrect ? "答對了，可以前往下一步。" : "再試一次，先看這個線索。"}</strong><p>${explanation}</p>`;
    const next = form.querySelector("[data-finish]");
    if (next) next.disabled = !isCorrect;
    feedback.focus();
  }
  if (form.hasAttribute("data-quiz") && submittedQuestion === null) {
    const index = Number(form.dataset.quiz);
    if (index !== data.answers.length) return;
    data.answers.push(selected);
    submittedQuestion = index;
    saveProgress();
    render();
    focusOn("quiz-feedback");
  }
});


        return {
          render,
          progress() {
            return {
              completed: data.completed.length,
              stations: stations.length,
              answered: data.answers.length,
              questions: quiz.length,
              correct: quiz.filter((question, index) => question[3] === data.answers[index]).length
            };
          }
        };
        },
"civics": (root, location) => {
"use strict";

const stations = [
  {title:"這件事，該由哪一級政府處理？",short:"中央與地方",stage:"投入",concept:"權責與地方自治",summary:"從颱風停課與宜蘭行政區地圖，辨認地方政府的層級。",color:"#477d88",tint:"#e4f0f2"},
  {title:"誰規畫、誰執行、誰監督？",short:"行政與立法",stage:"聚焦",concept:"分權與制衡",summary:"讀懂預算、自治條例與地方公共服務，練習找到負責機關。",color:"#9a7842",tint:"#f6efdb"},
  {title:"選人、決定事情，投票有什麼不同？",short:"投票與公平",stage:"組織",concept:"人民主權與程序公平",summary:"辨認選舉、罷免和公投，試算公投結果，檢查公平原則。",color:"#6c77a1",tint:"#eeeef7"},
  {title:"還不能投票，現在可以做什麼？",short:"公民行動",stage:"遷移",concept:"參與與公共利益",summary:"用宜蘭通學案例練習查證、聽取不同意見和提出可行建議。",color:"#a57364",tint:"#f7ece6"}
];

const lessonViews = {
  powers: [
    ["全國一致｜中央為主","外交與國防需要全國一致的決策與執行，主要由中央處理。","分辨中央與地方的權限，是在看政府不同層級之間的垂直分權。"],
    ["因地制宜｜地方處理","同一場颱風，各地風雨和交通條件可能不同。地方政府可依相關規定與當地情況研判是否停止上班上課。","自治讓地方能回應居民需求，仍要依法律行使權限。"],
    ["跨區問題｜中央地方合作","河川整治、空氣汙染等問題可能跨區或需要大量資源。中央可協調或提供補助，地方則從現地需求規畫並執行。","課本的雲林溪案例中，環境部補助、雲林縣政府辦理整治。"]
  ],
  services: [
    ["身分證或戶籍","辦理初領身分證、遷徙登記等戶籍服務，可認識戶政事務所的業務。"],
    ["房屋或土地登記","房屋移轉或土地權利登記，屬於地政事務所的業務。"],
    ["疫苗與公共衛生","衛生所提供公共衛生服務，例如依安排辦理預防接種等。"],
    ["交通與福利","地方行政機關可規畫交通、文化或社會福利服務。要找負責單位，可先確認地點、公共設施的管理機關及事項性質。"]
  ],
  votes: [
    ["選舉｜選出人","選民依法選出行政首長或民意代表，由當選人處理公務或監督施政。例如選縣長、縣議員。"],
    ["罷免｜決定現任者是否去職","符合規定時，選民可透過法定提議、連署和投票等程序，決定特定現任公職人員是否在任期內去職。"],
    ["公投｜對事情表態","合乎法定範圍的公共議題，可以依法進入公民投票，由投票權人對特定議題表態。公投有自己的資格、程序與通過條件。"]
  ],
  fairness: [
    ["普通｜誰能投？","凡符合法定資格的人都有投票機會。資格以法定條件判定，性別、宗教或財產多寡不能成為額外門檻。"],
    ["平等｜每票怎麼算？","同一項投票中，每位有投票權者的選票價值相同，不能因身分而加權。同一天的不同選舉或不同票種，應分開理解。"],
    ["直接｜誰做選擇？","由選民自己對候選人或議題作選擇。本人作決定可避免由代理者替選民改變選擇。"],
    ["無記名｜誰知道我的選擇？","設置遮蔽圈選處，選票上不加姓名或身分記號，保障個別選擇的祕密。開票時可以公開統計總數，不公開個人的投票內容。"]
  ],
  voices: [
    ["學生與行人","希望車輛停讓，有清楚的穿越動線。可以觀察放學時段的車流和人車交會位置。"],
    ["接送家長","希望有明確的接送區，避免臨時停車影響過馬路的人。可比較不同接送點的步行距離與安全。"],
    ["居民與商家","希望可出入住家、進貨，也需要行人安全。可提出分時停靠、改用其他卸貨點等調整方案。"],
    ["學校與道路管理機關","學校可協助彙整校內需求。道路管理機關可檢視路口、標線和工程條件，再與相關單位協作。"]
  ]
};

const checkpoints = [
  ["甲涉及全國的外交政策，乙涉及不同縣市依當地風雨研判是否停止上班上課。哪個分法最合理？",
    ["甲、乙都由每一鄉鎮自行決定。","甲主要由中央處理，乙由地方依法按情況研判。","甲由地方處理，乙主要由中央逐校決定。","甲和乙是在同一層級的行政機關、立法機關間分工。"],1,
    "這是中央與地方之間的垂直分權。外交需要全國一致，地方災害措施要考慮不同地區的風雨和通行情況。"],
  ["縣府編列改善通學步道的預算。後續最符合行政與立法分工的是什麼？",
    ["縣議會負責發包，縣府負責對議員質詢。","法院審議縣府的年度工程預算。","縣議會審議預算並監督，縣府依預算辦理工程。","縣府與縣議會人員各施工一半。"],2,
    "議會審議預算與監督，行政機關規畫及執行。兩者處在同一層級，形成水平分權。"],
  ["模擬投票中，工作人員要求同學把姓名寫在選票上。哪一項公平原則最直接受到影響？",
    ["無記名","普通","平等","直接"],0,
    "寫上姓名會讓他人辨識個別選擇。無記名能保障投票祕密，減少選民受到施壓的可能。"],
  ["學生希望改善校門外的縣管道路。哪個行動最能讓意見進入公共決策？",
    ["只在同學群組抱怨，等待其他人代為處理。","立刻讓全班投票，要求縣府照票數施工。","只蒐集一位同學的看法，就說附近所有人都同意。","先整理人車交會時段與位置，聽取其他用路人意見，再向學校與道路管理機關提出具體建議。"],3,
    "有效參與包括提出可查證的資料、考慮不同使用者，並把建議送到有權評估的機關。"]
];

const quiz = [
  [0,"颱風靠近時，兩縣市參考各自風雨與交通條件，作出不同的停班停課決定。最能說明哪個概念？",
   ["全國統一，所有地方應採相同措施","行政機關與立法機關交換職權","地方依法因地制宜，回應不同地區的情況","跨縣市的事務只能由鄉鎮公所處理"],2,
   "各地風雨和通行情形可能不同。地方機關依規定研判，是因地制宜的例子。","L05 第 185–186 頁"],
  [0,"哪一組最能呈現中央與地方之間的垂直分權？",
   ["中央主管國防，地方辦理社區公共服務。","縣政府編列預算，縣議會審議預算。","鄉公所執行工程，鄉民代表會監督。","同一縣府兩個單位協調活動日期。"],0,
   "垂直分權比較政府不同層級。縣政府和縣議會是在同層級分工。","L05 第 186 頁"],
  [0,"新北市、基隆市、宜蘭市都叫「市」。哪個配對正確？",
   ["新北市是縣轄市，基隆市是直轄市。","基隆市和宜蘭市都與縣同級。","宜蘭市是直轄市，新北市與鄉鎮同級。","新北市是直轄市，基隆市與縣同級，宜蘭市隸屬宜蘭縣。"],3,
   "行政區名稱相同，層級可能不同。宜蘭市是縣轄市，層級與鄉、鎮相同。","L05 第 186–187 頁"],
  [0,"直轄市一般區和直轄市山地原住民區的主要差異是什麼？",
   ["兩種區都一律屬地方自治團體。","一般區區長由市長依法任用，山地原住民區依法設民選區長與區民代表。","兩種區都一律由市長任用區長，而且都設代表會。","一般區可選區長，山地原住民區則沒有區公所。"],1,
   "一般區公所是行政派出機關。山地原住民區是地方自治團體，設區公所與區民代表會。","L05 第 186、192 頁；《地方制度法》第 58、83-2 條"],
  [0,"宜蘭縣兩個鄉鎮共用的河川出現汙染，整治同時涉及上游、下游和不同管理單位。哪種做法較適當？",
   ["先確認權責與汙染範圍，再由相關地方與中央機關按需要協調和分工。","由其中一個鄉在行政區界線上停止調查。","由縣議會代替所有管理機關直接辦理施工。","無論範圍與權責，一律由最靠近河口的居民自行處理。"],0,
   "跨區河川問題需要比對流域與管理權責。中央和地方可協調資源，分工執行。","L05 第 191 頁"],
  [0,"村（里）長通常由居民依法選出。只憑這個線索，能判定村（里）也是地方自治團體嗎？",
   ["能，所有有民選職務的區域都必然是自治團體。","能，村（里）長與縣長擁有相同的自治權限。","不能，還要看法定地位；村（里）並不因設有村（里）長而成為地方自治團體。","不能，因為村（里）長一定由縣議會指派。"],2,
   "要依法律辨別自治團體。村（里）長是基層民選職務，辦理村（里）公務及交辦事項。","L05 第 186 頁；《地方制度法》第 14、59 條"],
  [1,"哪一個機關配對符合宜蘭縣和羅東鎮各自的地方立法機關？",
   ["宜蘭縣政府、羅東鎮公所","宜蘭縣議會、羅東鎮公所","宜蘭縣政府、羅東鎮民代表會","宜蘭縣議會、羅東鎮民代表會"],3,
   "縣的立法機關是縣議會，鎮的立法機關是鎮民代表會。縣政府與鎮公所分別是行政機關。","L05 第 186、190 頁"],
  [1,"民眾要申請初領國民身分證，哪一個機關最符合這項業務？",
   ["地政事務所","戶政事務所","衛生所","縣議會"],1,
   "身分證件和戶籍登記屬戶政業務。地政事務所處理土地、房屋等登記。","L05 第 189、191 頁"],
  [1,"縣府要增加偏鄉公車班次，預算由縣議會審議，議員也追問執行成果。這是哪種關係？",
   ["水平分權，地方行政與地方立法分工並互相監督。","垂直分權，由中央指揮地方辦理公車。","直接民主，由全縣公民投票決定每班時刻。","司法監督，由縣議會行使法院的審判權。"],0,
   "縣政府與縣議會同層級。縣府規畫和執行，議會審議預算並監督施政。","L05 第 186、188、190 頁"],
  [1,"某縣議會通過一項自治條例，由縣政府公布。下列哪句最正確？",
   ["同一條例公布後，全臺各縣市自動適用。","議會一通過，自治條例就可優先於牴觸的法律。","條例針對該自治團體事項，須遵守上位法規的界線。","它是縣議會的施政命令，可以直接取代法院裁判。"],2,
   "自治條例可回應地方需求，仍須符合憲法、法律及其他適用的上位法規。","L05 第 190 頁；《地方制度法》第 25、30 條"],
  [1,"中央訂出托育政策並提供資源，地方增設據點，依各區人口與交通需求安排。最能說明什麼？",
   ["凡中央提供資源，地方就失去所有自治權限。","地方立法機關可直接取代行政機關照顧兒童。","中央與地方各自為政就能充分照顧全部需求。","中央提供政策與資源，地方按需求配合推動。"],3,
   "中央與地方可以互相協力。地方能用在地資訊調整做法，也可借助中央資源。","L05 第 189、191 頁"],
  [1,"公園增設無障礙坡道後，議員想知道完成度與使用情形。最符合議員職權的做法是什麼？",
   ["以施工承包商名義調整工程。","請行政機關說明預算支出、進度與改善效果。","改由議會受理所有坡道施工承包資格。","以法院名義裁判施工廠商違約。"],1,
   "議員可質詢並監督施政，行政機關負責工程規畫及執行。","L05 第 190 頁"],
  [2,"下列哪項最適合用「選舉」完成？",
   ["選出下一任縣長。","決定某位在任民意代表是否依法提前去職。","對符合規定的地方重大政策投同意或不同意。","對地方公共設施提出使用意見。"],0,
   "選舉用來選出公職人員。提前去職屬罷免；依規定對政策投票屬公投。","L06 第 197–198 頁"],
  [2,"區域立委選舉的候選人票與政黨票，分別用來做什麼？",
   ["候選人票選縣長，政黨票選村（里）長。","兩票都圈同一位區域立委候選人，該人可得兩票。","候選人票決定區域席次的當選人，政黨票用於分配不分區席次。","候選人票決定不分區席次，政黨票決定選民對政策案的同意。"],2,
   "以區域立委選民為例，候選人票與政黨票各有用途。政黨票不會加到區域候選人的個人得票上。","L06 第 197 頁；《憲法增修條文》第 4 條"],
  [2,"小晴滿 19 歲，符合一般公民投票的國籍、居住等其他資格。就年齡而言，還未達一般地方公職選舉門檻。她的情況是什麼？",
   ["地方公職選舉與一般公投都須等到 20 歲。","兩種投票的年齡門檻都已達到。","能投地方公職選舉，但未達一般公投年齡。","可參與一般公投，但未達地方公職選舉年齡。"],3,
   "一般公投年齡門檻為 18 歲，一般公職選舉為 20 歲，各自還有其他法定資格。","L06 第 199 頁；《公民投票法》第 7–8 條、《公職人員選舉罷免法》第 14 條"],
  [2,"模擬一般公投有 1,200 名投票權人，有效同意票 280 票、有效不同意票 210 票。依兩個門檻判斷，結果如何？",
   ["通過，因同意票比不同意票多。","不通過，雖然同意票較多，仍少於投票權人總數的四分之一。","通過，因同意票超過有效票的一半，其他比例不用看。","不通過，因同意票必須超過所有投票權人一半。"],1,
   "1,200 的四分之一是 300。280 雖高於 210，卻未達 300，兩項條件須同時達成。","L06 第 198 頁；《公民投票法》第 29 條"],
  [2,"班級做模擬投票，規定學生會幹部每人可投兩票，其他學生各一票。最直接違反哪項公平原則？",
   ["無記名，因為所有人都能匿名。","直接，因為大家都親自投票。","平等，因為同一項表決的票數權重不一樣。","普通，因為學生會幹部不能參加。"],2,
   "同一投票中，每位投票權人享有相同的選票價值。讓一部分人多投，改變了票權的平等。","L06 第 199–200 頁"],
  [2,"若模擬投票規定每組由一人代替其他組員決定投給哪個提案，最直接影響哪個原則？",
   ["直接","普通","平等","無記名"],0,
   "直接原則重視每位投票權人親自作選擇。題幹的關鍵是他人代為決定投票內容。","L06 第 200 頁"],
  [2,"宣布模擬投票結果時，想兼顧透明與選票保密。哪項做法最適當？",
   ["公布每位投票者姓名及選擇。","只告知勝出的方案，省略計票總數和程序。","允許投票者亮票，作為計票透明的依據。","公開計票程序與各選項總票數，保護個人的選擇。"],3,
   "公共計票可以核對程序和總票數；個人投票選擇仍受無記名原則保障。","L06 第 200–203 頁"],
  [3,"國中生還不能參加一般公職人員選舉。下列哪個做法仍屬參與公共事務？",
   ["請家長依自己的指示替自己投票。","查閱公車路線與需求，和同學整理建議送給負責機關。","等到有選舉權再開始關心公車政策。","只把活動照片收藏起來，完全不討論公共問題。"],1,
   "政治參與包含關注議題、討論和表達意見。學生也能以資料和具體建議影響公共事務。","L06 第 196、207 頁"],
  [3,"地方候選人聲稱當選議員後要「親自發包」「立即施工」。若學生想評估政見可行性，最合適的做法是什麼？",
   ["查核議員的法定職權，以及相關預算和施工機關。","只比較政見海報的美觀度。","把留言最多的說法當成已通過的預算。","認為所有公職人員都有完全相同的行政權限。"],0,
   "政見要和職權、財源及執行條件一起看。議員能審議、監督，工程執行由行政機關處理。","L05 第 188–190 頁；L06 第 201 頁"],
  [3,"群組流傳「所有居民都支持改設接送區」的貼文，但來源不明，也沒有調查方法。哪個做法最可靠？",
   ["轉貼數多就可以當成所有居民的意見。","只詢問立場相同的同學，以免得到不同回答。","查明來源、調查對象與方法，再比對居民、學生與家長的不同意見。","貼文出現百分比，就可直接推論相同結果適用全縣。"],2,
   "查證資訊要看來源與調查方法，也要確認資料有沒有代表相關群體。","L06 第 196、201 頁；第 4 站"],
  [3,"選舉期間有人提出「收下禮券並承諾支持某人」。什麼回應符合民主素養？",
   ["只要大家收到同額禮券，選舉就仍然公平。","把收禮券當成比較候選人政見的方法。","認為只要在圈票處保密，票與禮券交換就合理。","拒絕以利益交換選票，依可信資訊與政見自主判斷。"],3,
   "以利益影響選民會損害自由選擇及公平性。選民應查閱政見與可靠資料。","L06 第 200–201 頁"],
  [3,"改善通學動線時，學生希望行走安全，店家擔心送貨困難。什麼做法較能兼顧兩方需求？",
   ["完全以班級多數意見處理，不必理解居民和店家。","比較人車交會最密集的時段，評估分時卸貨或替代停靠點。","直接取消全區所有停靠空間，不必評估轉移風險。","因為意見不一樣，停止所有通學改善討論。"],1,
   "先釐清各方需求，再調整時段或地點，能把討論從選邊站帶向可執行的方案。","生活應用｜第 4 站"],
  [3,"道路標線改善後，學生想知道是否達到預期效果。最適合怎麼做？",
   ["只看工程是否拍了完工照片。","向同學詢問有沒有收到施工通知。","在相近時段比較改善前後的人車衝突，蒐集不同使用者回饋，再向主管機關詢問後續。","只統計社群上對工程貼文按讚的人數。"],2,
   "把改善前後的現場證據和使用者回饋放在一起，能檢驗效果並提出後續調整。","生活應用｜第 4 站"]
];

"use strict";

const storageKey = "taiwan-civics-local-participation-l05-l06-v1";
const find = id => root.querySelector("#" + id);
const optionLetters = ["A", "B", "C", "D"];
let data = readProgress();
let submittedQuestion = null;

function readProgress() {
  const empty = { completed: [], answers: [], reflection: "" };
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (!stored || typeof stored !== "object") return empty;
    const completed = Array.isArray(stored.completed)
      ? stored.completed.slice(0, stations.length).filter((item, i) => item === i)
      : [];
    const answers = Array.isArray(stored.answers)
      ? stored.answers.slice(0, quiz.length).filter(item => Number.isInteger(item) && item >= 0 && item < 4)
      : [];
    const reflection = typeof stored.reflection === "string" ? stored.reflection.slice(0, 800) : "";
    return { completed, answers, reflection };
  } catch {
    return empty;
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch {
    // In restricted browsing contexts, progress stays available for the current page session.
  }
}

function stationUrl(index) {
  return `#station-${index + 1}`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
}

function quizLinkLabel() {
  if (data.answers.length === quiz.length) return "查看檢核結果";
  return data.answers.length > 0 ? "繼續 25 題檢核" : "開始 25 題檢核";
}

function nextStudyLink() {
  return data.completed.length === stations.length
    ? `<a class="button light" href="#quiz">${quizLinkLabel()}</a>`
    : `<a class="button light" href="${stationUrl(data.completed.length)}">${data.completed.length ? `繼續第 ${data.completed.length + 1} 站` : "從第 1 站開始"}</a>`;
}

function showHome() {
  const route = stations.map((station, i) => {
    const finished = i < data.completed.length;
    const unlocked = i <= data.completed.length;
    const content = `<span class="route-index">${i + 1}</span><h3>${station.short}</h3><p>${station.summary}</p>
      <span class="status">${finished ? "已完成 · 可複習" : unlocked ? "可以開始" : "完成前一站後開放"}</span>`;
    const style = `style="--accent:${station.color};--tint:${station.tint}"`;
    const card = unlocked
      ? `<a class="route-card" ${style} href="${stationUrl(i)}">${content}</a>`
      : `<div class="route-card" ${style} aria-disabled="true">${content}</div>`;
    return `<li>${card}</li>`;
  }).join("");

  return `
    <section class="hero" aria-labelledby="page-title">
      <div class="hero-copy">
        <p class="hero-kicker">八年級公民自學</p>
        <h1 id="page-title">公共問題<span>找誰？怎麼參與？</span></h1>
        <p class="desc">從颱風停班停課到校門口的交通安全，讀懂地方政府如何分工，也練習讓自己的意見被聽見。</p>
        ${nextStudyLink()}
      </div>
      <figure class="hero-visual">
        <img src="${assets["civics-river.jpg"]}" width="306" height="228" alt="雲林溪整治後的河岸、步道與周邊街區">
        <figcaption>中央與地方合作整治雲林溪 · 課本第 191 頁</figcaption>
      </figure>
    </section>
    <section aria-labelledby="route-title">
      <div class="route-head"><h2 id="route-title">你的學習路線</h2><p>已完成 ${data.completed.length}／${stations.length} 站</p></div>
      <ol class="route">${route}</ol><p class="route-thinking">每一站都用這個順序推理：先找有權處理的機關，再選參與管道，最後用證據追蹤結果。</p>
    </section>
    <section class="band">
      <div><h2>學後檢核 · 25 題</h2><p>完成四站後，挑戰情境題與史料題。作答後可看解析、回顧答錯的題目。</p></div>
      ${data.completed.length === stations.length ? `<a class="button" href="#quiz">${quizLinkLabel()}</a>` : ""}
    </section>`;
}

function sidebar(active) {
  const links = stations.map((station, i) => {
    const number = i < data.completed.length ? '<span aria-label="已完成">✓</span>' : i + 1;
    const content = `<span class="number">${number}</span><span>${station.short}</span>`;
    return i <= data.completed.length
      ? `<a href="${stationUrl(i)}"${i === active ? ' aria-current="step"' : ""}>${content}</a>`
      : `<span class="blocked" title="完成前一站後開放">${content}</span>`;
  }).join("");
  return `<nav class="sidebar" aria-label="學習路線">
    <a class="home-link" href="#home">自學首頁</a>
    <p>學習進度 ${data.completed.length}／${stations.length} 站</p>
    <progress value="${data.completed.length}" max="${stations.length}" aria-label="學習進度"></progress>
    ${links}
    <a class="quiz-nav" href="#quiz"${active === "quiz" ? ' aria-current="page"' : ""}>學後檢核 · 25 題</a>
  </nav>`;
}

function layout(active, content) {
  return `<div class="layout">${sidebar(active)}<div class="study stack">${content}</div></div>`;
}

function switches(key, prompt) {
  const [first] = lessonViews[key];
  return `<div class="switcher" role="group" aria-label="${prompt}">
    ${lessonViews[key].map(([label], i) =>
      `<button type="button" data-view="${key}" data-index="${i}" aria-controls="read-${key}" aria-pressed="${i === 0}">${label}</button>`
    ).join("")}
  </div>
  <div class="reading" id="read-${key}" aria-live="polite">${reading(first)}</div>`;
}

function reading([, ...paragraphs]) {
  return paragraphs.map(line => `<p>${line}</p>`).join("");
}

function lessonFigure(src, width, height, alt, caption) {
  const figureId = "figure-" + String(width) + "x" + String(height);
  const canZoom = width >= 600 && height > 250;
  return `<figure class="atlas-figure">
    <div class="atlas-scroll" id="${figureId}"><img src="${src}" width="${width}" height="${height}" alt="${alt}"></div>
    <figcaption class="source">${caption}</figcaption>
    ${canZoom ? `<button type="button" class="figure-button" data-zoom="${figureId}" aria-controls="${figureId}" aria-expanded="false">放大圖表</button>` : ""}
  </figure>`;
}

function showLessonContent(index) {
  if (index === 0) return `
    <section class="panel">
      <h2>從一則停班停課消息開始</h2>
      <div class="notes"><strong>情境</strong>　同一場颱風接近，山區道路可能中斷，平原的交通可能仍能維持。不同縣市為什麼會有不同決定？</div>
      <p>點選三類事務，找出它們需要全國一致、按地方情況處理，還是跨層級合作。</p>
      ${switches("powers", "中央與地方權責的三個例子")}
      <p class="source">課本第 185–186、191 頁 · 《天然災害停止上班及上課作業辦法》</p>
    </section>
    <section class="panel">
      <h2>看地圖分辨行政區層級</h2>
      <p>先在地圖上找新北市、基隆市、宜蘭縣，再把視線移到右邊的宜蘭地圖，找宜蘭市和羅東鎮。</p>
      ${lessonFigure(assets["civics-yilan.jpg"], 748, 515, "臺灣行政區地圖及宜蘭縣鄉鎮市放大圖。宜蘭市和羅東鎮都位於宜蘭縣。", "圖 4-5-3 節錄｜我國行政區圖與宜蘭縣示例 · 課本第 187 頁")}
      <div class="table-wrap"><table aria-label="三種市的層級">
        <thead><tr><th scope="col">名稱</th><th scope="col">層級</th></tr></thead>
        <tbody>
          <tr><th scope="row">新北市</th><td>直轄市</td></tr>
          <tr><th scope="row">基隆市</th><td>與縣同級的市</td></tr>
          <tr><th scope="row">宜蘭市</th><td>宜蘭縣所轄的市，與鄉、鎮同級。</td></tr>
        </tbody>
      </table></div>
      <details><summary>同樣叫「區」，都有地方自治嗎？</summary><p>直轄市一般區的區公所是市政府的派出機關，區長由市長依法任用。直轄市山地原住民區有地方自治團體地位，依法設區公所與區民代表會，可以選區長、區民代表。村（里）有村（里）長，也須依法律區分其地位，村（里）本身並非地方自治團體。</p></details>
      <p class="source">課本第 186–187、192 頁 · 《地方制度法》第 14、58、59、83-2 條</p>
    </section>`;

  if (index === 1) return `
    <section class="panel">
      <h2>行政機關與立法機關各做什麼？</h2>
      <div class="table-wrap"><table aria-label="地方行政和地方立法">
        <thead><tr><th scope="col">層級</th><th scope="col">地方行政機關</th><th scope="col">地方立法機關</th></tr></thead>
        <tbody>
          <tr><th scope="row">直轄市</th><td>直轄市政府</td><td>直轄市議會</td></tr>
          <tr><th scope="row">縣、與縣同級的市</th><td>縣政府、市政府</td><td>縣議會、市議會</td></tr>
          <tr><th scope="row">縣轄鄉、鎮、市</th><td>鄉公所、鎮公所、縣轄市公所</td><td>鄉民代表會、鎮民代表會、縣轄市民代表會</td></tr>
          <tr><th scope="row">直轄市山地原住民區</th><td>區公所</td><td>區民代表會</td></tr>
          <tr><th scope="row">分工</th><td>規畫和執行公共服務、辦理自治事項及委辦事項。</td><td>議決預算與自治法規，質詢、監督施政。</td></tr>
        </tbody>
      </table></div>
      <div class="notes"><strong>這是水平分權。</strong> 同一層級內，行政與立法分工。地方自治不包括司法、考試與監察權。</div>
      <p class="source">課本第 186、188–190、193 頁</p>
    </section>
    <section class="panel">
      <h2>追蹤一項通學改善案</h2>
      <ol class="geo-flow" aria-label="縣級地方公共工程的分工">
        <li>縣府<br><strong>規畫措施、編列預算</strong></li>
        <li>縣議會<br><strong>審議預算、監督施政</strong></li>
        <li>縣府與有關單位<br><strong>執行、檢視成果</strong></li>
      </ol>
      <details><summary>地方通過的自治條例有什麼界線？</summary><p>地方立法機關通過自治條例，由地方行政機關公布。條例用來處理地方自治事項，仍須遵守憲法、法律及適用的上位法規。</p></details>
      <p class="source">課本第 188–190 頁 · 《地方制度法》第 25、30、35–37、40 條</p>
    </section>
    <section class="panel">
      <h2>日常服務要找誰？</h2>
      ${switches("services", "地方公共服務對應機關")}
      <p class="source">課本第 189、191 頁</p>
    </section>`;

  if (index === 2) return `
    <section class="panel">
      <h2>先認出投票對象和目的</h2>
      <p>選舉和罷免都是對「人」作選擇。公投是對符合法定範圍的「事」表態。</p>
      ${switches("votes", "選舉、罷免、公民投票")}
      <details><summary>分辨候選人票與政黨票</summary><p>以區域立委選民為例，候選人票是選出本區的立委，政黨票用於分配全國不分區及僑居國外國民立委席次。票種不同，計票各自獨立。</p></details>
      <details><summary>公職選舉與一般公投的年齡有何差異？</summary><p>一般公職選舉的投票年齡是 20 歲。依《公民投票法》舉行的一般公投，年齡門檻是 18 歲。能否投票還要看國籍、居住等法定資格及該次選務公告。</p></details>
      <details><summary>從參選到公告結果，有哪些步驟？</summary><p>候選人登記與競選後，選民憑本人國民身分證領票，在圈票處用選務提供的工具圈選並投入票匭。投票結束後開票、計票，由選務機關公告結果。候選人的年齡等資格會隨職務而異。</p></details>
      <p class="source">課本第 197–203 頁 · 《公民投票法》第 7–8 條、《公職人員選舉罷免法》第 14、18 條</p>
    </section>
    <section class="panel">
      <h2>開票小實驗｜兩道門檻都要過</h2>
      <p>法定的一般公投通過條件，同意票要<b>多於不同意票</b>，也要<b>達到全體投票權人數的四分之一</b>。</p>
      ${lessonFigure(assets["civics-referendum.jpg"], 749, 223, "課本圖示的公投流程為提案、連署、公告、投票，再依兩項門檻判定結果", "圖 4-6-3｜公民投票流程簡圖 · 課本第 198 頁")}
      <form data-referendum>
        <fieldset>
          <legend>改一改票數，看看結果怎麼變</legend>
          <div class="vote-inputs">
            <label>投票權人總數<input name="total" type="number" min="1" max="100000000" step="1" value="1000" required></label>
            <label>有效同意票<input name="yes" type="number" min="0" max="100000000" step="1" value="240" required></label>
            <label>有效不同意票<input name="no" type="number" min="0" max="100000000" step="1" value="200" required></label>
          </div>
        </fieldset>
        <button class="button outline calc-submit" type="submit">判斷是否通過</button>
        <div class="feedback" id="vote-result" role="status" tabindex="-1"></div>
      </form>
      <p class="source">課本第 198 頁 · 《公民投票法》第 29 條</p>
    </section>
    <section class="panel">
      <h2>公平投票的四個檢查問題</h2>
      ${switches("fairness", "普通、平等、直接、無記名")}
      <div class="notes"><strong>想一想。</strong> 某場模擬投票的出席率很高，但大家的選擇都會被他人看見。除了出席率，還應查選民能不能自由決定、投票過程是否保密。</div>
      <p class="source">課本第 199–205 頁 · 《憲法》第 129 條</p>
    </section>`;

  return `
    <section class="panel">
      <h2>從關心議題到提出建議</h2>
      <p>政治參與包括關注時事、討論政策、向機關或民意代表表達意見，也包含依法參加政黨活動、集會遊行、投票或參選。</p>
      <div class="columns">
        <div class="fact"><h3>找得到的證據</h3><p>用日期、地點、觀察結果及來源支持主張。看到不明消息，先查發布者、資料怎麼收集，再和其他證據比對。</p></div>
        <div class="fact"><h3>想得到的不同立場</h3><p>比較政策的好處、成本與影響對象。讀候選人政見時，查他能行使什麼職權、需要哪些資源。拒絕用利益交換選票。</p></div>
      </div>
      <p class="source">課本第 196、201、207 頁</p>
    </section>
    <section class="panel">
      <h2>宜蘭通學提案｜校門外怎麼走更安全？</h2>
      <div class="reading"><p>在這個課堂模擬情境，校門外是一段縣管道路。放學時，接送車和學生在同一個路口交會。有人希望增設行人等候區，附近店家擔心卸貨空間減少。</p></div>
      <p class="case-prompt">點選不同角色，先聽需求，再試著提出照顧兩方的方案。</p>
      ${switches("voices", "通學路口的各方觀點")}
      <label for="reflection"><strong>寫一段通學提案（可選填）</strong>　可記下時段與路口特徵，使用虛構名稱。</label>
      <textarea id="reflection" maxlength="800" placeholder="我觀察到＿＿。除了學生，＿＿也有需求。我建議＿＿，提交給＿＿。改善後可用＿＿檢查。">${escapeHtml(data.reflection)}</textarea>
      <details><summary>看一個提案例子</summary><p>我會記錄幾天放學時間的人車交會點，再詢問學生、接送家長和附近店家。可以試行行人等候區與分時卸貨，請學校彙整後向道路管理機關反映。試行前後比較相近時段的衝突次數，再決定如何調整。</p></details>
    </section>`;
}

function checkReferendum(form) {
  const fields = new FormData(form);
  const counts = ["total", "yes", "no"].map(name => {
    const value = fields.get(name);
    return typeof value === "string" && value.trim() ? Number(value) : NaN;
  });
  const [total, yes, no] = counts;
  const feedback = find("vote-result");
  if (counts.some(count => !Number.isInteger(count) || count < 0 || count > 100000000)
      || total === 0 || yes + no > total) {
    feedback.className = "feedback try";
    feedback.textContent = "請確認投票權人總數至少為 1，且有效同意票與不同意票的合計沒有超過投票權人總數。";
  } else {
    const threshold = Math.ceil(total / 4);
    const first = yes > no;
    const second = yes >= threshold;
    feedback.className = `feedback ${first && second ? "good" : "try"}`;
    feedback.innerHTML = `<strong>${first && second ? "兩項都達成，本案通過。" : "本案未通過。"}</strong>
      <p>同意票多於不同意票：${first ? "符合" : "未符合"}（${yes} 票對 ${no} 票）。</p>
      <p>同意票達全體投票權人四分之一：${second ? "符合" : "未符合"}（至少 ${threshold} 票，實得 ${yes} 票）。</p>`;
  }
  feedback.focus();
}

function optionsHtml(options, selected = null, correct = null) {
  return options.map((label, i) => {
    const answered = selected !== null;
    const state = answered && i === correct ? " correct"
      : answered && i === selected ? " incorrect" : "";
    return `<label class="option${state}"><input type="radio" name="answer" value="${i}" required${i === selected ? " checked" : ""}${answered ? " disabled" : ""}>
      <span><strong>${optionLetters[i]}.</strong> ${label}</span></label>`;
  }).join("");
}

function showStation(index) {
  const station = stations[index];
  const [question, options] = checkpoints[index];
  const finished = index < data.completed.length;
  const next = index === stations.length - 1 ? "#quiz" : stationUrl(index + 1);
  const nextLabel = index === stations.length - 1 ? "前往 25 題檢核" : `前往第 ${index + 2} 站`;
  const lesson = `<header class="lesson-head">
    <p class="kicker">第 ${index + 1} 站 · ${station.stage} · ${station.concept}</p>
    <h1>${station.title}</h1><p>${station.summary}</p>
  </header>
  ${showLessonContent(index)}
  <section class="panel">
    <h2>過站練習</h2>
    <form data-check="${index}">
      <fieldset><legend>${question}</legend><div class="options">${optionsHtml(options)}</div></fieldset>
      <div class="feedback" id="checkpoint-feedback" role="status" tabindex="-1"></div>
      <div class="actions">
        <button type="submit" class="button outline">核對答案</button>
        ${finished ? `<a class="button" href="${next}">${nextLabel}</a>` :
          `<button type="button" class="button" data-finish="${index}" disabled>完成本站並${nextLabel}</button>`}
      </div>
    </form>
  </section>`;
  return layout(index, lesson);
}

function showQuizLocked() {
  return layout("quiz", `<header class="lesson-head"><p class="kicker">學後檢核</p><h1>完成四站，開啟 25 題</h1><p>接著完成第 ${data.completed.length + 1} 站，就能繼續下一步。</p></header>
    <section class="panel"><a class="button" href="${stationUrl(data.completed.length)}">前往第 ${data.completed.length + 1} 站</a></section>`);
}

function showQuiz() {
  if (data.completed.length < stations.length) return showQuizLocked();
  if (data.answers.length === quiz.length && submittedQuestion === null) return showResults();
  const index = submittedQuestion ?? data.answers.length;
  const [station, question, options, correct, explanation, source] = quiz[index];
  const answered = submittedQuestion !== null;
  const selected = answered ? data.answers[index] : null;
  const feedback = answered ? `<div class="feedback ${selected === correct ? "good" : "try"}" id="quiz-feedback" tabindex="-1">
    <strong>${selected === correct ? "答對了！" : `正確答案是 ${optionLetters[correct]}. ${options[correct]}`}</strong>
    <p>${explanation}</p><p class="source">複習線索 · ${source}</p></div>` : "";

  return layout("quiz", `<header class="lesson-head"><p class="kicker">四站學習完成</p><h1>學後檢核</h1><p>每題 4 分。選好並送出後，閱讀解析再進入下一題。</p></header>
    <section class="panel">
      <div class="quiz-meta"><strong>第 ${index + 1}／${quiz.length} 題</strong><span class="source">${stations[station].short}</span></div>
      <progress class="quiz-progress" value="${data.answers.length}" max="${quiz.length}" aria-label="作答進度"></progress>
      <form data-quiz="${index}">
        <fieldset><legend id="quiz-question" tabindex="-1">${question}</legend><div class="options">${optionsHtml(options, selected, correct)}</div></fieldset>
        ${feedback}
        <div class="actions">${answered
          ? `<button type="button" class="button" id="next-question">${index === quiz.length - 1 ? "看成績與複習提醒" : "下一題"}</button>`
          : '<button type="submit" class="button">送出答案</button>'}
        </div>
      </form>
    </section>`);
}

function showResults() {
  const correctTotal = quiz.filter((item, i) => item[3] === data.answers[i]).length;
  const categories = stations.map((station, n) => {
    const items = quiz.map((item, i) => ({ item, i })).filter(({ item }) => item[0] === n);
    const good = items.filter(({ item, i }) => item[3] === data.answers[i]).length;
    return `<li><div><a href="${stationUrl(n)}">${station.short}</a><strong>${good}／${items.length}</strong></div>
      <progress value="${good}" max="${items.length}" aria-label="${station.short}答對題數"></progress></li>`;
  }).join("");
  const corrections = quiz.map(([station, question, options, correct, explanation, source], i) => {
    const picked = data.answers[i];
    if (picked === correct) return "";
    return `<details><summary>第 ${i + 1} 題 · ${question}</summary>
      <p>你的答案：${optionLetters[picked]}. ${options[picked]}</p>
      <p><strong>正確答案：${optionLetters[correct]}. ${options[correct]}</strong></p>
      <p>${explanation}</p><p class="source">${source} · <a href="${stationUrl(station)}">回第 ${station + 1} 站複習</a></p></details>`;
  }).join("");

  return layout("quiz", `<header class="lesson-head"><p class="kicker">已作答 ${quiz.length} 題</p><h1>你的學習結果</h1>
      <p class="score"><strong>${correctTotal * 4}</strong><small>分／100 分</small></p><p>答對 ${correctTotal}／${quiz.length} 題。</p></header>
    <section class="panel"><h2>各主題答對題數</h2><p>點主題名稱可以回該站複習。</p><ul class="result-bars">${categories}</ul></section>
    <section class="panel quiz-review"><h2>錯題回顧</h2>
      ${corrections || "<p>全部答對。試著向同學說明一項公共問題該找哪個機關，以及國中生可以如何參與。</p>"}
      <div class="actions"><a class="button outline" href="#home">回到自學首頁</a><button class="button" type="button" id="restart-quiz">重新作答 25 題</button></div>
    </section>`);
}

function render(focus = false) {
  const hash = location.hash;
  const match = hash.match(/^#station-([1-4])$/);
  const index = match ? Number(match[1]) - 1 : null;
  if (index !== null && index > data.completed.length) {
    location.replace(stationUrl(data.completed.length));
    return;
  }
  root.innerHTML = index !== null ? showStation(index) : hash === "#quiz" ? showQuiz() : showHome();
  location.qualifyLinks(root);
  if (focus) {
    window.scrollTo(0, 0);
    root.focus({ preventScroll: true });
  }
}

function focusOn(id) {
  find(id)?.focus();
}

root.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const view = button.dataset.view;
  if (view) {
    const group = button.closest(".switcher");
    group.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
    const index = Number(button.dataset.index);
    find(`read-${view}`).innerHTML = reading(lessonViews[view][index]);
  }
  if (button.dataset.zoom) {
    const image = find(button.dataset.zoom);
    const expanded = image.classList.toggle("expanded");
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "恢復原尺寸" : "放大圖表";
    if (expanded) {
      image.tabIndex = 0;
      image.setAttribute("aria-label", "可水平捲動的圖表");
      image.setAttribute("role", "region");
    } else {
      image.scrollLeft = 0;
      image.removeAttribute("tabindex");
      image.removeAttribute("aria-label");
      image.removeAttribute("role");
    }
  }
  if (button.hasAttribute("data-finish") && !button.disabled) {
    const index = Number(button.dataset.finish);
    if (index === data.completed.length) {
      data.completed.push(index);
      saveProgress();
      location.hash = index === stations.length - 1 ? "#quiz" : stationUrl(index + 1);
    }
  }
  if (button.id === "next-question") {
    submittedQuestion = null;
    render();
    if (data.answers.length < quiz.length) focusOn("quiz-question");
    else {
      window.scrollTo(0, 0);
      root.focus({ preventScroll: true });
    }
  }
  if (button.id === "restart-quiz") {
    data.answers = [];
    submittedQuestion = null;
    saveProgress();
    render(true);
  }
});

root.addEventListener("input", event => {
  if (event.target.id === "reflection") {
    data.reflection = event.target.value;
    saveProgress();
  }
});

root.addEventListener("submit", event => {
  event.preventDefault();
  const form = event.target;
  if (form.hasAttribute("data-referendum")) {
    checkReferendum(form);
    return;
  }
  const submitted = new FormData(form).get("answer");
  if (submitted === null) return;
  const selected = Number(submitted);
  if (form.hasAttribute("data-check")) {
    const station = Number(form.dataset.check);
    const [, , correct, explanation] = checkpoints[station];
    const feedback = find("checkpoint-feedback");
    const isCorrect = selected === correct;
    feedback.className = `feedback ${isCorrect ? "good" : "try"}`;
    feedback.innerHTML = `<strong>${isCorrect ? "答對了，可以前往下一步。" : "再試一次，先看這個線索。"}</strong><p>${explanation}</p>`;
    const next = form.querySelector("[data-finish]");
    if (next) next.disabled = !isCorrect;
    feedback.focus();
  }
  if (form.hasAttribute("data-quiz") && submittedQuestion === null) {
    const index = Number(form.dataset.quiz);
    if (index !== data.answers.length) return;
    data.answers.push(selected);
    submittedQuestion = index;
    saveProgress();
    render();
    focusOn("quiz-feedback");
  }
});


        return {
          render,
          progress() {
            return {
              completed: data.completed.length,
              stations: stations.length,
              answered: data.answers.length,
              questions: quiz.length,
              correct: quiz.filter((question, index) => question[3] === data.answers[index]).length
            };
          }
        };
        }
};
const subjects = [
  {
    id: "history", label: "歷史", code: "L05・L06", topic: "從被迫開港到東亞變局",
    description: "讀條約、比較清日改革，追蹤朝鮮與臺灣的處境如何改變。",
    photo: "history-shanghai.jpg", alt: "舊上海外灘的街道、車輛與船隻", caption: "上海外灘",
    color: "#a18352", source: "歷史｜西力衝擊下的東亞世界・清末變局與社會文化的變遷"
  },
  {
    id: "geography", label: "地理", code: "L02-1・L02-2", topic: "山海之間讀懂東北亞",
    description: "讀地形與氣候圖，比較日本、南韓與北韓的產業和生活。",
    photo: "geography-busan.jpg", alt: "釜山港的船舶、起重機和依山臨海的街區", caption: "南韓釜山港",
    color: "#478a80", source: "地理｜東北亞的自然環境與文化・東北亞的經濟發展與挑戰"
  },
  {
    id: "civics", label: "公民", code: "L05・L06", topic: "地方政府與公民行動",
    description: "分辨地方機關的權責，練習公投判讀與提出通學改善建議。",
    photo: "civics-river.jpg", alt: "雲林溪整治後的河岸、步道與兩旁街區", caption: "雲林溪河川整治",
    color: "#7183a5", source: "公民｜地方政府・政治參與"
  }
];

const dashboard = document.getElementById("dashboard");
const main = document.getElementById("main");
const footerDetail = document.getElementById("footer-detail");
const lawReferences = document.getElementById("official-sources");
const navigationLinks = document.querySelectorAll("[data-nav]");

function currentRoute() {
  const [course, screen] = window.location.hash.slice(1).split("/");
  if (!Object.hasOwn(lessonMounts, course)) return { subject: null, screen: "home" };
  const target = /^(station-[1-4]|quiz)$/.test(screen) ? screen : "home";
  return { subject: course, screen: target };
}

function subjectHref(subject, route) {
  return route === "#home" ? `#${subject}` : `#${subject}/${route.slice(1)}`;
}

function courseLocation(subject) {
  return {
    get hash() { return "#" + currentRoute().screen; },
    set hash(route) { window.location.hash = subjectHref(subject, route); },
    replace(route) { window.location.replace(subjectHref(subject, route)); },
    qualifyLinks(root) {
      for (const link of root.querySelectorAll('a[href^="#"]')) {
        link.setAttribute("href", subjectHref(subject, link.getAttribute("href")));
      }
    }
  };
}

const courses = Object.fromEntries(subjects.map(subject => {
  const root = document.getElementById(subject.id);
  return [subject.id, { root, setup: lessonMounts[subject.id](root, courseLocation(subject.id)) }];
}));

function subjectCard(subject, progress) {
  const { completed, stations, answered, questions, correct } = progress;
  const done = answered === questions;
  const next = completed === 0 ? "#home" : completed < stations ? `#station-${completed + 1}` : "#quiz";
  const label = done ? "查看成績"
    : answered > 0 ? "繼續檢核"
    : completed === stations ? "開始檢核"
    : completed > 0 ? "繼續學習" : "進入課程";
  const quizStatus = done ? `檢核 ${Math.round(correct / questions * 100)} 分`
    : answered > 0 ? `檢核 ${answered}／${questions} 題` : "檢核尚未開始";
  const accessibleLabel = `${subject.label}${label}`;

  return `<article class="portal-card" style="--subject-accent:${subject.color}">
    <figure class="portal-cover">
      <img src="${assets[subject.photo]}" alt="${subject.alt}"><figcaption>${subject.caption}</figcaption>
    </figure>
    <div class="portal-card-body">
      <div class="portal-card-head"><h3>${subject.label}</h3><span class="portal-lesson-code">${subject.code}</span></div>
      <p><strong>${subject.topic}</strong></p>
      <p class="portal-description">${subject.description}</p>
      <div class="portal-card-progress">
        <strong>已完成 ${completed}／${stations} 站</strong><span>${quizStatus}</span>
        <progress value="${completed}" max="${stations}" aria-label="${subject.label}學習站進度"></progress>
      </div>
      <a class="button portal-action" href="${subjectHref(subject.id, next)}" aria-label="${accessibleLabel}">${label}</a>
    </div>
  </article>`;
}

function renderDashboard() {
  const progress = subjects.map(subject => courses[subject.id].setup.progress());
  const stationCount = progress.reduce((sum, item) => sum + item.stations, 0);
  const completed = progress.reduce((sum, item) => sum + item.completed, 0);
  const finishedQuizzes = progress.filter(item => item.answered === item.questions).length;
  dashboard.innerHTML = `<header class="portal-hero">
    <div><p class="portal-kicker">八年級 · 上學期</p><h1 id="portal-title">社會科自學入口</h1>
    <p class="portal-intro">選一科開始。每科有四站探究，完成後可做 25 題學後檢核。</p></div>
    <section class="portal-overview" aria-labelledby="portal-progress-heading">
      <h2 id="portal-progress-heading">我的學習進度</h2>
      <dl class="portal-metrics">
        <div><dt>已完成的學習站</dt><dd>${completed}／${stationCount} 站</dd></div>
        <div><dt>已完成檢核的科目</dt><dd>${finishedQuizzes}／${subjects.length} 科</dd></div>
      </dl>
      <progress value="${completed}" max="${stationCount}" aria-label="三科學習站總進度"></progress>
    </section>
  </header>
  <section aria-labelledby="portal-choose-title">
    <h2 class="portal-list-title" id="portal-choose-title">選擇學科</h2>
    <div class="portal-cards">${subjects.map((subject, index) => subjectCard(subject, progress[index])).join("")}</div>
  </section>`;
}

function showRoute(focus) {
  const { subject } = currentRoute();
  const definition = subjects.find(item => item.id === subject);
  dashboard.hidden = Boolean(definition);
  for (const [id, course] of Object.entries(courses)) {
    course.root.hidden = id !== subject;
    if (id !== subject) course.root.replaceChildren();
  }
  if (definition) dashboard.replaceChildren();
  lawReferences.hidden = subject !== "civics";
  footerDetail.textContent = definition?.source ?? "八年級上學期｜歷史・地理・公民";
  document.title = definition ? `${definition.label}｜八年級社會自學` : "八年級社會｜自學入口";
  for (const link of navigationLinks) {
    if (link.dataset.nav === (subject ?? "portal")) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (definition) {
    courses[subject].setup.render(focus);
  } else {
    renderDashboard();
    if (focus) {
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
  }
}

document.getElementById("skip-main").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener("hashchange", () => showRoute(true));
showRoute(false);
