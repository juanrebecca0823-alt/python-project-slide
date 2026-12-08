---
theme: seriph
fonts:
  sans: 'Noto Sans,Noto Sans TC'
  serif: 'Noto Serif,Noto Serif TC'
transition: fade
exportFilename: 地震與火山-AI監測
lineNumbers: false
mdc: true
canvasWidth: 1280
canvasHeight: 720
---

<div class="cover-slide">
  <div class="accent-line"></div>
  <div class="eyebrow">AI × EARTH SCIENCE</div>
  <h1>AI 在地震與火山的<br/>監測應用</h1>
  <h2>辨識、預警與防災的真實界線</h2>
  <div class="team">組員：阮紫瑄、杜沛璇、許洛禕</div>
  <img class="cover-art" src="/earth-fault.svg" alt="" />
</div>

<!-- 報告主軸是先釐清 AI 能做什麼，再看實際模型、數據與限制。 -->

---

## 報告目錄

<div class="toc-grid">
  <div class="toc-earth">
    <h3>地震篇</h3>
    <ol>
      <li>地震原理</li>
      <li>預警 vs. 預測</li>
      <li>確定性預測的限制</li>
      <li>機率性預測＋例子</li>
      <li>ETAS</li>
      <li>CL-ETAS</li>
      <li>優缺點</li>
    </ol>
  </div>
  <div class="toc-volcano">
    <h3>火山篇</h3>
    <ol>
      <li>火山原理</li>
      <li>預警 vs. 預測</li>
      <li>確定性預測的限制</li>
      <li>機率性預測＋例子</li>
      <li>傳統模型 vs. 深度學習</li>
      <li>致命盲區＋改良</li>
      <li>優缺點</li>
      <li>心得</li>
    </ol>
  </div>
</div>

---

## 地震
### 地震原理、預警、餘震預報與模型檢定

<div class="chapter-index">PART 01</div>

---

## 地震原理

<div class="two-col">
  <div class="statement-wrap">
    <div class="kpi">彈性回跳</div>
    <p v-click>岩層因板塊運動累積彈性應變能</p>
    <p v-click>應力超過岩石強度時沿斷層破裂</p>
    <p v-click>P 波、S 波與表面波引起地表搖晃</p>
  </div>
  <svg v-click class="architecture" viewBox="0 0 700 420">
    <line x1="80" y1="210" x2="620" y2="210" stroke="#D6D2C4" stroke-width="18"/>
    <path d="M280 130 L350 210 L420 130" fill="none" stroke="#C85A32" stroke-width="8"/>
    <circle cx="350" cy="210" r="18" fill="#C85A32"/>
    <path d="M350 210 Q430 210 500 140" fill="none" stroke="#6B6860" stroke-width="5" stroke-dasharray="10 8"/>
    <text x="350" y="80" text-anchor="middle">應變能累積</text>
    <text x="350" y="280" text-anchor="middle">斷層破裂</text>
    <text x="350" y="330" text-anchor="middle">P／S／表面波</text>
  </svg>
</div>

<!-- 地殼或上地函岩層持續受擠壓、張裂或剪切，斷層破裂後儲存能量轉化為地震波。 -->

---

## 預警 vs. 預測

<div class="two-col">
  <div>
    <div class="kpi">預警</div>
    <p v-click>地震發生後，以初期 P 波推估震度與 PGV</p>
  </div>
  <div class="contrast-block">
    <div class="kpi">預測</div>
    <p v-click>事前精確知道何時、何地、多少規模</p>
  </div>
</div>

<div class="bottom-claim" v-click>預警搶的是地震發生後的秒數</div>

---

## 確定性預測的限制

<div class="statement-list">
  <p v-click>地下斷層摩擦、岩石破裂與應力累積難以直接觀測</p>
  <p v-click>地下水位、氡氣、電磁變化不一定出現於每次大地震前</p>
  <p v-click>規模在破裂展開時才決定，地震沒有固定週期</p>
</div>

<div class="kpi big-bottom" v-click>沒有唯一前兆</div>

---

## 預警 ≠ 預測

<div class="single-fact">
  <div class="kpi">P 波剛抵達</div>
  <p v-click>AI 才開始推估震源參數與區域震度</p>
  <p v-click>能爭取數秒，不代表能預知地震何時發生</p>
</div>

---

## 機率性預測＋例子

<div class="single-fact">
  <div class="kpi">Forecasting</div>
  <p v-click>未來 1 天、1 週、1 個月內發生規模 5 以上餘震的機率</p>
  <p v-click>美國本土規模 5.0 以上地震後，由作業化系統發布餘震機率</p>
</div>

<!-- 比照氣象預報，直接告訴民眾特定時間窗內發生特定規模餘震的機率。 -->

---

## 古登堡—里希特定律

<div class="image-full"><img src="/py_project_pic/image10.png" /></div>

---

## 修正大森法則

<div class="image-full"><img src="/py_project_pic/image11.png" /></div>

---

## 傳統 ETAS vs. 加入 AI 的 CL-ETAS

<div class="two-col">
  <div>
    <h3>ETAS</h3>
    <p v-click>只吃歷史地震目錄</p>
    <p v-click>內建規模與餘震時間衰減規律</p>
  </div>
  <div class="contrast-block">
    <h3>CL-ETAS</h3>
    <p v-click>ETAS 提供物理底稿</p>
    <p v-click>ConvLSTM 融合活動斷層特徵</p>
  </div>
</div>

---

## 階段 1/7～7/7

<div class="pipeline">
  <div v-click><b>1</b><span>抓取 USGS<br/>880 筆</span></div>
  <div v-click><b>2–4</b><span>ETAS 擬合<br/>網格＋斷層</span></div>
  <div v-click><b>5</b><span>ConvLSTM 訓練<br/>504 樣本</span></div>
  <div v-click><b>6–7</b><span>pyCSEP 評估<br/>匯出報表</span></div>
</div>

---

## 傳統 ETAS vs. CL-ETAS 熱區對比

<div class="image-compare">
  <figure v-click><img src="/py_project_pic/image6.png" /><figcaption>傳統 ETAS</figcaption></figure>
  <figure v-click><img src="/py_project_pic/image7.png" /><figcaption>CL-ETAS</figcaption></figure>
</div>

---

## 為何使用 pyCSEP？

<div class="statement-list">
  <p v-click><b>N-test</b>：餘震數量是否低估或高估</p>
  <p v-click><b>S-test</b>：預測熱區是否落在實際餘震空間</p>
  <p v-click><b>M-test</b>：規模分布是否符合 Gutenberg–Richter</p>
</div>

<div class="kpi big-bottom" v-click>拆解模型盲點</div>

---

## N-test：觀測 65 次，模型嚴重低估

<div class="image-full risk-image"><img src="/py_project_pic/image2.png" /></div>
<div class="image-kpi" v-click><b>觀測 65</b><span>N-test 未通過</span></div>

<!-- 分位數 0.0000、1.0000，震央核心預測遠低於實際 65 顆餘震。 -->

---

## S-test：空間熱區成功定位台灣中部

<div class="image-full"><img src="/py_project_pic/image3 2.png" /></div>

---

## M-test：規模分布通過檢定

<div class="image-full"><img src="/py_project_pic/image4.png" /></div>

---

## 921 回測：加入 AI 後表現如何？

<div class="two-col">
  <div>
    <h3>優勢</h3>
    <p v-click>融合活動斷層特徵</p>
    <p v-click>熱區往外圓滑，不只集中震央</p>
  </div>
  <div class="contrast-block">
    <h3>限制</h3>
    <p v-click>極端強震峰值被削平</p>
    <p v-click>N-test 低估比傳統模型更明顯</p>
  </div>
</div>

---

## 優缺點

<div class="two-col">
  <div>
    <h3>傳統模型</h3>
    <p v-click>快速、可解釋、容易部署</p>
    <p v-click>不能直接把斷層幾何納入運算</p>
  </div>
  <div class="contrast-block">
    <h3>深度學習</h3>
    <p v-click>能融合斷層與多維特徵</p>
    <p v-click>小樣本與極端外推仍容易失效</p>
  </div>
</div>

---

## 火山
### 火山原理、監測案例、VOISS-Net 與防災決策

<div class="chapter-index volcano-index">PART 02</div>

---

## 火山原理＋議題背景口頭講

<div class="single-fact volcano-fact">
  <div class="kpi">多重訊號</div>
  <p v-click>隱沒帶、張裂帶或熱點可形成岩漿</p>
  <p v-click>監測次聲波、地震、地表變形、氣體與衛星影像</p>
  <p v-click>臺灣大屯火山群的小油坑可觀測多種資料</p>
</div>

---

## 次聲波與地表變形原理

<div class="two-col volcano-two">
  <div>
    <h3>次聲波</h3>
    <p v-click>蒸氣或氣體穿過裂縫推動空氣</p>
    <p v-click>頻率低於 20 Hz，人耳通常聽不到</p>
  </div>
  <div class="contrast-block">
    <h3>地表變形</h3>
    <p v-click>地下物質或壓力變化可造成隆起或下沉</p>
    <p v-click>Sentinel-1 雷達比對可量到位移</p>
  </div>
</div>

---

## 為甚麼選 VOISS-Net？

<div class="single-fact volcano-fact">
  <div class="kpi">3 層 CNN</div>
  <p v-click>專門把地震波轉成 2D 時頻圖</p>
  <p v-click>架構輕量，適合連續監測與跨火山泛化</p>
  <p v-click>快速將長時間波形分成 7 類訊號</p>
</div>

---

## 傳統火山觀測 vs. VOISS-Net

<div class="two-col volcano-two">
  <div>
    <h3>傳統模型</h3>
    <p v-click>多感測器整合地震、GPS、衛星、氣體與次聲波</p>
    <p v-click>專家肉眼判讀或振幅門檻</p>
  </div>
  <div class="contrast-block">
    <h3>VOISS-Net</h3>
    <p v-click>主要輸入地震波形</p>
    <p v-click>CNN 自動提取特徵，直接輸出 7 類</p>
  </div>
</div>

---

## VOISS-Net 三個步驟

<div class="pipeline volcano-pipeline">
  <div v-click><b>1</b><span>2 分鐘波形</span></div>
  <div v-click><b>2</b><span>傅立葉轉時頻圖</span></div>
  <div v-click><b>3</b><span>3 層 CNN 分 7 類</span></div>
</div>

---

## VOISS-Net 混淆矩陣：Explosion 漏報約 25%

<div class="image-full volcano-image"><img src="/py_project_pic/image12.png" /></div>
<div class="image-kpi volcano-risk" v-click><b>25% 漏報</b><span>Explosion Recall 75.41%</span></div>

---

## 七類訊號與爆發列放大

<div class="image-full volcano-image"><img src="/py_project_pic/image13.png" /></div>

---

## F1-score 分類表現

<div class="image-full volcano-image"><img src="/py_project_pic/image14.png" /></div>

---

## 為甚麼 AI 會預測錯？

<div class="single-fact volcano-fact">
  <div class="kpi">時頻特徵相似</div>
  <p v-click>Explosion 12.4% 被誤判成 Broadband Tremor</p>
  <p v-click>另有 7.4% 被誤判成 Long Period</p>
  <p v-click>單靠地震波不容易區分所有爆發與震顫</p>
</div>

---

## 致命盲區＋改良

<div class="two-col volcano-two">
  <div>
    <h3>單一模型盲區</h3>
    <p v-click>爆發召回率 75.41%，約四分之一漏報</p>
    <p v-click>次聲波與衛星資料可互補</p>
  </div>
  <div class="contrast-block">
    <h3>改良方向</h3>
    <p v-click>三類風險機率加總警戒</p>
    <p v-click>結合次聲波模型交叉比對</p>
  </div>
</div>

---

## 優缺點

<div class="two-col volcano-two">
  <div>
    <h3>優點</h3>
    <p v-click>快速篩選大量時頻圖與衛星影像</p>
    <p v-click>協助分類構造地震、雜訊與震顫</p>
  </div>
  <div class="contrast-block">
    <h3>缺點</h3>
    <p v-click>可能漏判或誤判</p>
    <p v-click>實際噴發樣本不足，mAP 不等於預測成功率</p>
  </div>
</div>

---

## Sentinel-1 InSAR：AI 篩選、專家評審

<div class="image-full volcano-image"><img src="/py_project_pic/image5.png" /></div>

---

## Pavlof 火山案例

<div class="single-fact volcano-fact">
  <div class="kpi">493 天</div>
  <p v-click>2021–2022 長期噴發，分鐘級解析捕捉爆發脈衝</p>
  <p v-click>地震、次聲波、衛星與攝影機互相補充盲區</p>
  <p v-click>聯網投票成功過濾單一感測器誤報</p>
</div>

---

## 心得綜整

<div class="single-fact">
  <div class="kpi">可靠性取決於資料與測試</div>
  <p v-click>強震回測中加入 AI 仍需確認改善或退步</p>
  <p v-click>mAP 0.898 衡量訊號辨識，不是噴發預測</p>
  <p v-click>AI 最實際的價值是讓科學家更早注意到變化</p>
</div>

---

## 觀眾互動問題

<div class="single-fact">
  <div class="kpi">救援資源有限時，AI 準確率是否足以決策？</div>
  <p v-click>A 區 100 人受困；B 區 5 人受困</p>
  <p v-click>AI 預測 B 區強震機率較高</p>
  <p v-click>你會優先救哪一區？為什麼？</p>
</div>

---

## 參考文獻與資料來源

<div class="references">
  <p>Chan et al. (2026), TT-SAM, JGR: Solid Earth</p>
  <p>國家地震工程研究中心，《113 年度成果報告》頁 109–112</p>
  <p>Biggs et al. (2022), Sentinel-1 火山變形，Bulletin of Volcanology</p>
  <p>Tan & Fee (2025), VOISS-Net</p>
  <p>USGS／GNS／INGV；pyCSEP；GitHub.ETAS；地質雲；scikit-learn；ObsPy；EarthScope</p>
</div>
