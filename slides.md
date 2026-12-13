---
theme: seriph
fonts:
  sans: 'Noto Sans,Noto Sans TC'
  serif: 'Noto Serif,Noto Serif TC'
  mono: Fira Code
transition: slide-left
exportFilename: 地震與火山-AI監測
lineNumbers: false
mdc: true
canvasWidth: 1280
canvasHeight: 720
css: unocss
---

<div class="cover-bg-wrap">
  <img class="cover-bg-img" :src="$asset('/photos/etna0.jpg')" alt="" />
  <div class="cover-bg-scrim"></div>
</div>

<div class="cover-slide">
  <div class="accent-line"></div>
  <div class="eyebrow">AI × EARTH SCIENCE</div>
  <h1>AI 在地震與火山的<br/>監測應用</h1>
  <h2><TypeIn>辨識、預警與防災的真實界線</TypeIn></h2>
  <div class="team">組員：阮紫瑄、杜沛璇、許洛禕</div>
</div>

<Credit class="text-white/75">Mount Etna eruption photo</Credit>

---

## 分工表

<div class="team-table">

| 組員名稱 | 內容 | 貢獻度 |
| :---: | :---: | :---: |
| 阮紫瑄 | 模型實作 | 1/3 |
| 杜沛璇 | 火山資料 | 1/3 |
| 許洛禕 | 地震資料 | 1/3 |

</div>

---

## 報告目錄

<div class="toc-grid toc-main">
  <div class="toc-earth">
    <div class="toc-head"><span>PART 1</span><h3>地震篇</h3></div>
    <ol>
      <li>地震原理</li>
      <li>預警 v.s. 預測</li>
      <li>機率性預測與案例</li>
      <li>傳統模型與公式</li>
      <li>ETAS／CL-ETAS 操作</li>
      <li>pyCSEP 模型檢定</li>
    </ol>
  </div>
  <div class="toc-volcano">
    <div class="toc-head"><span>PART 2</span><h3>火山篇</h3></div>
    <ol>
      <li>火山原理</li>
      <li>傳統模型 v.s. 深度學習模型</li>
      <li>致命盲區＋改良</li>
      <li>優缺點</li>
      <li>實際例子</li>
      <li>心得</li>
    </ol>
  </div>
</div>

---

<div class="mindmap-page">
  <img :src="$asset('/py_project_pic/地震心智圖.png')" alt="地震心智圖" />
</div>

---

<div class="chapter-hero-grid">
  <div>
    <h2>地震</h2>
    <h3>地震原理、預警、餘震預報與模型檢定</h3>
    <div class="chapter-index">PART 01</div>
  </div>
  <Pic src="/photos/part01.jpg" motion="kenburns" class="h-104" />
</div>

<Credit>AI-generated image (gpt-image-2)</Credit>

---

<MindmapFocus src="/py_project_pic/地震心智圖.png" :x="16.5" :y="28" :w="29" :h="14" :scale="1.85" accent="#C85A32" />

---

## 地震原理

<div class="two-col">
  <div class="statement-wrap">
    <div class="kpi">彈性回跳</div>
    <p v-click>岩層因板塊運動累積彈性應變能</p>
    <p v-click>應力超過岩石強度時沿斷層破裂</p>
    <p v-click>P 波、S 波與表面波引起地表搖晃</p>
  </div>
  <FaultRupture top="應變能累積" mid="斷層破裂" bottom="P／S／表面波" />
</div>

---

<MindmapFocus src="/py_project_pic/地震心智圖.png" :x="71.5" :y="44.5" :w="24" :h="18" :scale="1.95" accent="#C85A32" />

---

## 預警 v.s. 預測

<div class="warning-editorial">
  <div class="warning-grid">
    <div class="warning-card">
      <div class="kpi">預警</div>
      <p v-click>地震發生後，利用初期 P 波推估震度與到時差</p>
    </div>
    <div class="prediction-card">
      <div class="kpi">預測</div>
      <p v-click>事前估計何時、何地、多少規模或多少機率</p>
    </div>
  </div>
  <Pic src="/photos/warning.jpg" motion="reveal" class="warning-pic" />
</div>

<Credit class="credit-left">AI-generated image (gpt-image-2)</Credit>

---

## 預警與預測的詳細差別

<div class="warning-detail">
<div>
<h3>預警公式</h3>
<div class="formula">

$$d = \frac{v_p \cdot v_s}{v_p - v_s} \cdot t = k \cdot t$$

</div>
</div>
<div>
<h3>台灣例子</h3>
<p v-click>P 波先抵達測站；S 波相隔越久，震央距離越遠。</p>
<p v-click>中央氣象署可利用測站資料、震源位置與區域地形估算即時震度。</p>
</div>
<div>
<h3>預測是甚麼</h3>
<p v-click>預測通常回答未來時間窗內、特定地區發生餘震或強震的機率。</p>
</div>
</div>

<div class="seismogram-card">
  <Seismogram />
</div>

---

<MindmapFocus src="/py_project_pic/地震心智圖.png" :x="76.5" :y="76" :w="44" :h="30" :scale="1.55" accent="#C85A32" />

---

## 甚麼是機率性預測？

<div class="two-col-media">
  <div class="probability-case">
    <div class="probability-badge">概率性預報</div>
    <p v-click>在美國本土發生規模 5.0 以上地震後，美國地質調查局（USGS）會透過自動化的作業系統（結合 ETAS 與其他模型）發布官方餘震預報，直接告訴民眾：</p>
    <div class="probability-line" v-click><b><span v-mark="{ type: 'highlight', color: '#facc1559', multiline: true }">未來 1 天、1 週、1 個月內</span></b><br/>發生規模 5 以上餘震的機率是幾％？</div>
    <p v-click>讓救災單位與民眾評估風險。</p>
  </div>
  <Pic src="/photos/ai-probability-forecast.jpg" motion="kenburns" class="h-92" />
</div>

<Credit class="credit-left">AI-generated photo (Nano Banana)</Credit>

---

<MindmapFocus src="/py_project_pic/地震心智圖.png" :x="86" :y="10" :w="26" :h="12" :scale="2.0" accent="#C85A32" />

---

## 傳統模型公式

<div class="formula-grid">
<div>
<h3>古登堡—里希特定律</h3>
<div class="formula">

$$\log_{10}N = a - bM$$

</div>
</div>
<div>
<h3>修正大森法則</h3>
<div class="formula">

$$n(t) = \frac{K}{(t + c)^p}$$

</div>
</div>
<div>
<h3>ETAS 時變強度</h3>
<div class="formula formula-small">

$$\lambda(t, x, y) = \mu + \sum_{t_i < t} \frac{K e^{\alpha(M_i - M_0)}}{(t - t_i + c)^p [r_{ij}^2 + d]^q}$$

</div>
</div>
</div>

<img class="formula-omori" :src="$asset('/py_project_pic/image11.png')" alt="修正大森法則圖" />

---

## ETAS：台灣地震時間序列

<div class="etas-photo-grid">
  <img :src="$asset('/py_project_pic/ETAS 時間的照片.png')" alt="ETAS 時間照片" />
  <div>
    <div class="kpi">地點：台灣</div>
    <p><b>總筆數：</b><CountUp>880</CountUp> 筆</p>
    <p><b>訓練：</b><CountUp>815</CountUp> 筆</p>
  </div>
</div>


---

## ETAS 資料來源

<div class="data-source-grid">
  <div>
    <h3>台灣地震目錄</h3>
    <p v-click>資料來源：地質雲</p>
    <p v-click>地理範圍限定台灣</p>
  </div>
  <img :src="$asset('/py_project_pic/ETAS資料筆數.png')" alt="ETAS 資料筆數" />
</div>

---

<MindmapFocus src="/py_project_pic/地震心智圖.png" :x="86.5" :y="22.5" :w="27" :h="12" :scale="2.0" accent="#C85A32" />

---

## CL-ETAS AI 操作步驟

<div class="ai-steps ai-steps-static">
  <div><b>階段 1/7</b><span>開始抓取 USGS 地震資料</span></div>
  <div><b>階段 2/7</b><span>開始傳統 ETAS 擬合</span></div>
  <div><b>階段 3/7</b><span>開始傳統 ETAS 200 組模擬</span></div>
  <div><b>階段 4/7</b><span>建立 0.2 度每週網格、斷層鄰近度與向量化 ETAS 基準特徵<br/>地質雲活動斷層筆數：135</span></div>
  <div><b>階段 5/7</b><span>開始 4 通道 CL-ETAS PyTorch 訓練</span></div>
  <div><b>階段 6/7</b><span>開始雙模型 pyCSEP N/S/M 評估</span></div>
  <div><b>階段 7/7</b><span>匯出 CSV、Excel 報表與比較圖</span></div>
</div>


---

## CL-ETAS 收斂曲線

<div class="image-full">
  <img :src="$asset('/py_project_pic/CL-ETAS收斂曲線.png')" alt="CL-ETAS 收斂曲線" />
</div>


---

## 地震預測熱區圖

<div class="heatmap-page">
  <img :src="$asset('/py_project_pic/地震預測熱區圖.png')" alt="地震預測熱區圖" />
</div>

---

## 為何使用 pyCSEP 當作模型檢測？

<div class="two-col-media">
  <div class="why-csep-stack">
    <div v-click><b>第一點</b><span>多維度拆解模型盲點</span></div>
    <div v-click><b>第二點</b><span>pyCSEP 是由全球地震學界共同維護的<span v-mark.underline.orange>開源標準</span></span></div>
  </div>
  <Pic src="/photos/seismograph.jpg" motion="kenburns" class="h-92" />
</div>

<Credit class="credit-left">Photo: Seismograph drum</Credit>

---

## 震是要對決：傳統模型 vs. CL-ETAS

<div class="duel-page">
  <div class="duel-figure">
    <img :src="$asset('/py_project_pic/傳統模型對決.png')" alt="傳統模型對決表格" />
    <span class="hl-ring hl-yellow" style="top:14.6%"></span>
    <span class="hl-ring hl-yellow" style="top:28.8%"></span>
    <span class="hl-ring hl-blue" style="top:85.8%"></span>
  </div>
  <p><b>補充：</b>N-test（數量）、S-test（空間）與 M-test（規模）</p>
</div>

---

<MindmapFocus src="/py_project_pic/地震心智圖.png" :x="16.5" :y="63" :w="19" :h="15" :scale="2.0" accent="#C85A32" />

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

<img class="pros-cons-illus" :src="$asset('/diagrams/pros-cons-balance.svg')" alt="天平插圖：傳統模型與深度學習的優缺點比較" />

---

## 報告目錄：火山篇

<div class="volcano-toc-grid">
  <div class="toc-volcano">
    <h3>火山篇</h3>
    <ol>
      <li><b>一、火山原理</b></li>
      <li><b>二、傳統模型 v.s. 深度學習模型</b></li>
      <li><b>三、致命盲區＋改良</b></li>
      <li><b>四、優缺點</b></li>
      <li><b>五、心得</b></li>
    </ol>
  </div>
  <Pic src="/photos/pavlof.jpg" motion="kenburns" class="h-104" />
</div>

<Credit>Pavlof Volcano eruption plume</Credit>

---

<div class="mindmap-page volcano-mindmap">
  <img :src="$asset('/py_project_pic/火山觀測方法心智圖 (6).png')" alt="火山心智圖" />
</div>

---

<MindmapFocus src="/py_project_pic/火山觀測方法心智圖 (6).png" :x="83.5" :y="46.5" :w="17" :h="14" :scale="2.0" accent="#2B6CB0" />

---

<div class="volcano-principle-full">
  <img :src="$asset('/py_project_pic/火山原理圖.png')" alt="火山原理圖" />
</div>

---

<MindmapFocus src="/py_project_pic/火山觀測方法心智圖 (6).png" :x="21" :y="26" :w="33" :h="15" :scale="1.75" accent="#2B6CB0" />

---

## 傳統模型 v.s. 深度學習模型

<div class="volcano-editorial">
  <div class="volcano-editorial-cards volcano-two">
    <div>
      <h3>傳統觀測</h3>
      <p v-click>地震、GPS、衛星、氣體與次聲波多感測器整合</p>
      <p v-click>專家判讀、振幅門檻與現場經驗</p>
    </div>
    <div class="contrast-block">
      <h3>深度學習：VOISS-Net</h3>
      <p v-click>主要輸入地震波形與時頻圖</p>
      <p v-click>CNN 自動萃取特徵並分類七類訊號</p>
    </div>
  </div>
  <Pic src="/photos/xiaoyoukeng.jpg" motion="kenburns" class="h-96" />
</div>

<Credit class="credit-left">Photo: Xiaoyoukeng fumaroles</Credit>

---

<MindmapFocus src="/py_project_pic/火山觀測方法心智圖 (6).png" :x="11.5" :y="48" :w="18" :h="12" :scale="2.1" accent="#2B6CB0" />

---

## VOISS-Net CNN 操作步驟

<Stagger class="cnn-steps volcano-pipeline">
  <div><b>1</b><span>切取 2 分鐘地震波形</span></div>
  <div><b>2</b><span>轉成時頻圖</span></div>
  <div><b>3</b><span>輸入 3 層 CNN</span></div>
  <div><b>4</b><span>輸出七類訊號機率</span></div>
</Stagger>

<SignalFlowAnim class="mt-6" />


---

## VOISS-Net CNN 圖

<div class="image-full volcano-image">
  <img :src="$asset('/diagrams/cnn-pipeline.svg')" alt="VOISS-Net CNN 流程圖" />
</div>


---

## 傅立葉轉時頻圖

<div class="fourier-grid fourier-wide">
  <div>
    <h3>第一步：傅立葉轉換</h3>
    <p v-click>把震動波形分解成不同頻率成分。</p>
  </div>
  <div>
    <h3>第二步：轉成時頻圖</h3>
    <p v-click>把頻率、時間與能量一起呈現。</p>
  </div>
  <img :src="$asset('/py_project_pic/七類訊號-fee2025.png')" alt="七類火山地震訊號時頻圖" />
</div>

<Credit class="credit-left fig-source">圖片來源：Fee et al. (2025), <i>A generalized deep learning model to detect and classify volcano seismicity</i>, Volcanica 8(1): 305–323, Figure 2（CC BY 4.0）</Credit>

---

<MindmapFocus src="/py_project_pic/火山觀測方法心智圖 (6).png" :x="11.5" :y="61.5" :w="18" :h="12" :scale="2.1" accent="#2B6CB0" />

---

## VOISS-Net 混淆矩陣

<div class="confusion-page volcano-image">
  <div class="cm-wrap">
    <img :src="$asset('/py_project_pic/VOISS-net混淆矩陣.png')" alt="VOISS-Net 混淆矩陣" />
    <svg class="cm-ring" viewBox="0 0 100 100"><ellipse cx="50" cy="50" rx="44" ry="40" pathLength="100" /></svg>
    <div class="cm-tag"><CountUp>75.41%</CountUp></div>
  </div>
  <p>紅圈標示 Explosion 的正確率約 75.41%</p>
</div>


---

## 七類火山與地震訊號

<Stagger class="signal-table">
  <table>
    <thead><tr><th>英文名稱</th><th>中文名稱</th></tr></thead>
    <tbody>
      <tr><td>Earthquake</td><td>構造地震</td></tr>
      <tr><td>Explosion</td><td>火山爆發</td></tr>
      <tr><td>Noise</td><td>背景雜訊</td></tr>
      <tr><td>Long Period</td><td>長週期地震</td></tr>
      <tr><td>Broadband Tremor</td><td>寬頻震顫</td></tr>
      <tr><td>Harmonic Tremor</td><td>諧波震顫</td></tr>
      <tr><td>Monochromatic Tremor</td><td>單頻震顫</td></tr>
    </tbody>
  </table>
</Stagger>

---

## 七類訊號照片

<div class="image-xl volcano-image">
  <img :src="$asset('/py_project_pic/七類訊號-fee2025.png')" alt="七類火山地震訊號時頻圖" />
</div>

<Credit class="credit-left fig-source">圖片來源：Fee et al. (2025), <i>A generalized deep learning model to detect and classify volcano seismicity</i>, Volcanica 8(1): 305–323, Figure 2（CC BY 4.0）</Credit>


---

## VOISS-Net 火山評估

<div class="metric-table">
  <img :src="$asset('/py_project_pic/voiss-net火山評估.png')" alt="VOISS-Net 火山評估表" />
</div>

<div class="metric-legend">
  <div v-click><b>Precision</b><i>精確率</i><span>模型判定為某類的訊號中，真的屬於該類的比例</span><code>TP ÷ (TP + FP)</code></div>
  <div v-click><b>Recall</b><i>召回率</i><span>某類真實訊號中，被模型成功找出來的比例</span><code>TP ÷ (TP + FN)</code></div>
  <div v-click><b>F1-Score</b><i>F1 分數</i><span>Precision 與 Recall 的調和平均，兼顧兩者</span><code>2PR ÷ (P + R)</code></div>
  <div v-click><b>Support</b><i>樣本數</i><span>該類別在測試資料中的實際筆數（各 728 筆）</span></div>
</div>

<div class="metric-source">評分方法來源：scikit-learn（模型評分、F1-score、混淆矩陣）官方文件 https://scikit-learn.org/stable/modules/model_evaluation.html</div>


---

## 混淆矩陣：右側檢視

<div class="confusion-right">
  <div class="cm-figure">
    <img :src="$asset('/py_project_pic/VOISS-net混淆矩陣.png')" alt="VOISS-Net 混淆矩陣右側" />
    <span class="cm-ring" style="left:21.05%;top:59.65%"></span>
    <span class="cm-ring" style="left:58.33%;top:59.65%"></span>
  </div>
  <div>
    <h3>主要盲點</h3>
    <p v-click>Explosion 約 12.4% 被誤判成 Broadband Tremor。</p>
    <p v-click>另有約 7.4% 被誤判成 Long Period。</p>
  </div>
</div>


---

## 七類訊號圖

<div class="image-xl volcano-image">
  <div class="sig-figure">
    <img :src="$asset('/py_project_pic/七類訊號.png')" alt="七類訊號圖" />
    <svg v-click class="draw-ring" viewBox="0 0 1100 524"><rect x="491" y="12" width="95" height="506" rx="40" pathLength="100" transform="rotate(-0.6 538.5 265)" /></svg>
    <svg v-click class="draw-ring" viewBox="0 0 1100 524"><rect x="12" y="12" width="128" height="506" rx="40" pathLength="100" transform="rotate(-0.6 76.0 265)" /></svg>
  </div>
</div>


---

## 致命盲區＋改良

<div class="two-col volcano-two">
  <div>
    <h3>單一模型盲區</h3>
    <p v-click>Explosion 等類別相似，單靠地震波容易漏判或誤判。</p>
  </div>
  <div class="contrast-block">
    <h3>改良方向</h3>
    <p v-click>把 Explosion、Broadband Tremor（寬頻震顫）與 Long Period（長週期）的機率加總起來看，<span v-mark="{ type: 'highlight', color: '#facc1559', multiline: true }">只要總和高就提前警戒</span>。</p>
    <p v-click>結合次聲波（Infrasound）模型做交叉比對。</p>
  </div>
</div>

<CrossCheckAnim class="mt-6" />

---

<MindmapFocus src="/py_project_pic/火山觀測方法心智圖 (6).png" :x="80.5" :y="19" :w="21" :h="14" :scale="1.95" accent="#2B6CB0" />

---

## 優缺點

<div class="two-col volcano-two">
  <div>
    <h3>優點</h3>
    <p v-click>快速篩選大量時頻圖與監測資料。</p>
    <p v-click>協助分類構造地震、雜訊與震顫。</p>
    <p v-click>協助長期監測，讓科學家更早注意異常。</p>
  </div>
  <div class="contrast-block">
    <h3>缺點</h3>
    <p v-click>漏判：異常訊號未被判為爆發或噴發前兆。</p>
    <p v-click>誤判：正常活動被誤判成需要警戒的訊號。</p>
  </div>
</div>

<Pic src="/photos/xiaoyoukeng.jpg" motion="kenburns" class="pros-cons-pic" />
<Credit class="credit-left">Photo: Xiaoyoukeng fumaroles</Credit>

---

<MindmapFocus src="/py_project_pic/火山觀測方法心智圖 (6).png" :x="26.5" :y="75.5" :w="22" :h="15" :scale="1.95" accent="#2B6CB0" />

---

## 實際例子：阿拉斯加 Pavlof 火山

<div class="case-lead">2021 年 8 月 – 2022 年 12 月，噴發長達 <b>493 天</b>；傳統做法靠值班人員每 12 小時人工看一次頻譜圖，負擔大、易看漏。</div>

<div class="two-col volcano-two case-pavlof">
  <div>
    <h3>互補一：地震＋次聲波，過濾誤報</h3>
    <p v-click>只看地震波：長週期地震群容易被誤判成爆發。</p>
    <p v-click>只看次聲波：容易被強風雜訊干擾。</p>
    <p v-click>兩者分類結果<b>聯網投票</b>，再對照傳統 RTM 爆發目錄 → 濾掉誤報，還原真實爆發時間軸。</p>
  </div>
  <div class="contrast-block">
    <h3>互補二：補上衛星與攝影機的盲區</h3>
    <p v-click>2022/5/28 地震波只見持續寬頻震顫 → 衛星熱影像證實是<b>熔岩溢流</b>。</p>
    <p v-click>雲層遮蔽、攝影機每 30 分鐘才一張 → VOISS-Net 以<b>分鐘級</b>抓出短暫爆發。</p>
  </div>
</div>

<div v-click class="case-takeaway">AI 不單獨下判斷，而是和其他觀測<span v-mark="{ type: 'highlight', color: '#facc1559' }">互相補位</span>，看出火山在「溢流」與「爆發」之間切換。</div>

---

<MindmapFocus src="/py_project_pic/火山觀測方法心智圖 (6).png" :x="81" :y="76" :w="20" :h="15" :scale="1.95" accent="#2B6CB0" />

---

## 心得

<div class="insight-grid insight-solo">
  <div class="insight-long">
    <p>做這份報告前，我們以為 AI 一定比傳統方法準，偵測到異常就能預測噴發。</p>
    <p>實測後才明白，AI 的可靠度取決於資料與驗證。</p>
    <p>在 921 餘震回測中，因逾 99% 網格無地震，模型一度全估為零；即便改用 ETAS 搭配 AI 結合斷層資料修正，仍比傳統模型更低估餘震數，顯示面對罕見強震仍須靠回測檢視得失。</p>
    <p>而在 VOISS-Net 研究裡，AI 雖能從時頻圖辨識火山訊號，但異常並不等於噴發。因此，<span v-mark="{ type: 'highlight', color: '#facc1559', multiline: true }">AI 在防災上最實際的價值是提早揪出異常</span>；是否提高警戒，仍須由專家綜合地震、地表變形與氣體等觀測資料判斷。</p>
  </div>
</div>

---

## 參考文獻與資料來源

<div class="references-wrap">
  <div class="references final-references">
    <p><b>七類訊號時頻圖（第 34、38 頁；Fee et al., 2025, Volcanica 8(1): 305–323, Figure 2，CC BY 4.0）：</b>https://doi.org/10.30909/vol/rjss1878</p>
    <p><b>七類訊號圖（第 41 頁，含地震與次聲波時頻圖；Tan et al., 2024, JGR: Solid Earth）：</b>https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2024JB029194</p>
    <p><b>scikit-learn：</b>https://scikit-learn.org/stable/modules/model_evaluation.html</p>
    <p><b>ObsPy：</b>https://docs.obspy.org/waveform_collection</p>
    <p><b>UAF GeoTools：</b>https://github.com/uafgeotools/waveform_collection</p>
    <p><b>公開地震資料庫 EarthScope Consortium：</b>EarthScope, formerly IRIS</p>
    <p><b>ETAS 模型：</b>https://github.com/</p>
    <p><b>台灣地震數據：</b>https://geologycloud.tw/api/v1/zh-tw/ActiveFault</p>
    <p><b>VOISS-Net：</b>https://github.com/avoalaska/voiss-net</p>
    <p><b>VOISS-Net 論文：</b>https://avo.alaska.edu/pdfs/cit16027.pdf</p>
    <p><b>火山原理：</b>https://tvo.ncree.niar.org.tw/knowledge/previous/volcanicbelt</p>
    <p><b>次聲波原理：</b>https://tvo.ncree.niar.org.tw/decrypt/watch/infrasonic</p>
    <p><b>國外 AI 案例與研究流程圖：</b>https://link.springer.com/article/10.1007/s00445-022-01608-x/figures/1</p>
    <p><b>Sierra Negra 變形圖與曲線：</b>https://link.springer.com/article/10.1007/s00445-022-01608-x/figures/5</p>
    <p><b>Comet 火山變形平台：</b>https://comet.nerc.ac.uk/comet-volcano-portal</p>
    <p><b>觀眾互動 A 區照片（2010 海地地震災民，Fred W. Baker III／U.S. DoD，公有領域）：</b>https://commons.wikimedia.org/wiki/File:Flickr_-_The_U.S._Army_-_Soldiers_set_up_security_and_provide_aid_in_Haiti.jpg</p>
    <p><b>觀眾互動 B 區照片（2015 尼泊爾地震 Bhaktapur，USAID／U.S. Dept. of State，公有領域）：</b>https://commons.wikimedia.org/wiki/File:Bhaktapur,_Nepal_Earthquake_Destruction_(17311761652).jpg</p>
  </div>
  <div class="ai-statement"><b>AI 使用聲明：</b>本簡報之研究主題、架構大綱與內容論述，均由本組成員自行構思與撰寫；生成式 AI 工具僅用於輔助投影片建置、版面設計與部分示意插圖之生成。</div>
</div>

---

## 觀眾互動問題

<div class="rescue-question">救援資源有限時，AI 準確率是否足以決策？</div>

<div class="rescue-ab">
  <div class="rescue-card rescue-a">
    <img :src="$asset('/photos/rescue-a-crowd.jpg')" alt="A 區：大批受困民眾" />
    <div class="rescue-label">
      <div class="rescue-num">100人</div>
      <div class="rescue-name">A 區受困</div>
      <div class="rescue-desc">基地高風險、救援需求高</div>
    </div>
  </div>
  <div class="rescue-heli">
    <img :src="$asset('/diagrams/rescue-helicopter.svg')" alt="救援直升機插圖" />
    <div>直升機救災</div>
    <div class="rescue-arrows"><span>◀</span><b>?</b><span>▶</span></div>
  </div>
  <div class="rescue-card rescue-b">
    <img :src="$asset('/photos/rescue-b-few.jpg')" alt="B 區：少數受困民眾" />
    <div class="rescue-label">
      <div class="rescue-num">5人</div>
      <div class="rescue-name">B 區受困</div>
      <div class="rescue-desc">AI 預測機率較高</div>
    </div>
  </div>
</div>

<div class="rescue-caption">救援資源有限：機率以外，還要看人數與專家判斷</div>

<Credit>Photos: A — Fred W. Baker III, U.S. DoD (Public domain); B — USAID / U.S. Dept. of State (Public domain), via Wikimedia Commons</Credit>
