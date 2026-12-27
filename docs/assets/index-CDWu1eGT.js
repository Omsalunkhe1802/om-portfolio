(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e={name:`Om Salunkhe`,role:`Junior Data Scientist at IBM`,intro:`I build data pipelines, predictive models and Power BI dashboards with Python, SQL, PySpark and Databricks.`,email:`salunkheom02@gmail.com`,github:`https://github.com/omsalunkhe`,about:[`I have 2+ years of professional experience across data science, data analytics and data engineering, working mainly in Python, SQL, machine learning, PySpark, Databricks and AWS.`,`My work covers large datasets, feature engineering, statistical analysis, ETL/ELT workflows and applying machine learning to business problems. I am also familiar with cloud data platforms and GenAI concepts such as RAG and LLMs.`],projects:[{title:`CreditLens`,subtitle:`Credit risk analytics and loan default prediction`,figures:[[`100K+`,`loan records`],[`2.5M+`,`payment transactions`],[`0.75`,`ROC-AUC, 2025 test set`],[`58.64%`,`recall, 2025 test set`]],points:[`Built an end-to-end credit risk pipeline using AWS S3, Databricks and PySpark.`,`Analyzed delinquency trends, loan vintage performance, roll rates and borrower repayment behavior.`,`Compared Logistic Regression, Random Forest and XGBoost using chronological train-validation-test splits. The test results above are from Logistic Regression.`],tech:`AWS S3, Databricks, PySpark, Python, Spark SQL, Delta Lake, Pandas, Scikit-learn, XGBoost`},{title:`AML Sentinel`,subtitle:`Anti-money-laundering risk detection and compliance`,points:[`Identifies suspicious transaction patterns, including structuring, round-tripping, money mule behavior and high-value transactions.`,`Scores risk at account level and raises automated alerts for high-risk customers.`,`Uses retrieval-augmented generation to look up AML regulations, including FATF, PMLA and RBI guidelines, and LLM-based workflows to explain compliance insights.`,`Automates Suspicious Activity Report generation, with Power BI dashboards for compliance monitoring.`],tech:`Python, PySpark, Machine Learning, GenAI, RAG, ChromaDB, Power BI`},{title:`Risk Forecasting Platform`,subtitle:`Enterprise predictive analytics and intelligent risk forecasting`,points:[`Designed an end-to-end predictive analytics solution for large-scale business datasets, with ingestion and transformation on AWS S3, Databricks and PySpark.`,`Handled exploratory analysis, missing values, outlier detection and feature engineering in Pandas and NumPy.`,`Developed Logistic Regression, Random Forest and XGBoost models, evaluated on accuracy, precision, recall, F1-score and ROC-AUC.`,`Created Power BI dashboards for business trends, predictive outcomes and key performance indicators.`],tech:`Python, SQL, Databricks, PySpark, AWS S3, Delta Lake, Pandas, NumPy, Scikit-learn, XGBoost, Power BI`},{title:`Hospital Analytics Dashboard`,subtitle:`Hospital operations, patient flow and financial performance`,points:[`Developed interactive Power BI dashboards, with ETL workflows that prepare healthcare datasets for reporting.`,`Implemented optimized DAX measures for key performance indicators and operational metrics.`,`Applied Row-Level Security and Incremental Refresh to support scalable reporting.`],tech:`SQL, Power BI, DAX, ETL`}],experience:[{role:`Junior Data Scientist`,place:`IBM`,dates:`June 2024 – Present`,points:[`Build and optimize data processing workflows using PySpark, Apache Spark and Databricks, with AWS S3 for storage and ingestion.`,`Extract, clean and explore structured and unstructured datasets, and write optimized SQL over large volumes of data.`,`Develop and evaluate classification and regression models using Scikit-learn and other machine learning libraries.`,`Create analytical reports and interactive Power BI dashboards, working with cross-functional teams on business requirements.`]},{role:`Web & Database Development Intern`,place:`Revolution IT Solutions, Kolhapur`,dates:`July 2023 – August 2023`,points:[`Designed and optimized MySQL queries for data storage, retrieval and reporting in web applications.`,`Analyzed database requirements and developed relational database solutions for internal web projects.`]}],skills:[[`Programming`,`Python, SQL, R`],[`Data science and ML`,`Scikit-learn, XGBoost, Regression, Classification, Clustering, Feature Engineering, Model Evaluation, Pandas, NumPy`],[`Big data`,`PySpark, Apache Spark, Hadoop, Spark SQL`],[`Cloud and platforms`,`AWS (S3, IAM), Databricks, Snowflake, Delta Lake`],[`Data engineering`,`ETL/ELT Pipelines, Data Ingestion, Data Transformation, Data Cleaning, Data Warehousing, Star Schema`],[`Visualization`,`Power BI, DAX, Matplotlib, Seaborn, MS Excel`],[`Databases`,`MySQL, ChromaDB`],[`Generative AI`,`RAG, LLM Fundamentals, Vector Databases`],[`Analytics`,`Exploratory Data Analysis, Statistical Analysis, Data Preprocessing, Business Intelligence`]],education:{degree:`B.Tech, Computer Science`,place:`Shivaji University`,dates:`September 2020 – May 2024`,note:`GPA 7.88/10`},certifications:[`Microsoft Certified: Power BI Data Analyst Associate`,`HackerRank SQL, Intermediate`,`Python for Data Science and Machine Learning, Udemy`]},t=`modulepreload`,n={},r={},i=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},a=function(e,a,o){let s=Promise.resolve();if(a&&a.length>0){let e,c=document.querySelector(`meta[property=csp-nonce]`),l=c?.nonce||c?.getAttribute(`nonce`);s=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(a.map(a=>{var s;a=function(e,t){return new URL(e,t).href}(a,o);let c=(s=a,import.meta.resolve?new URL(import.meta.resolve(s)):new URL(s,import.meta.url)),u=c.pathname.endsWith(`.css`);return i(n,c.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let n=u?e.styles:e.all,i=u?r[c.href]:void 0;if(!i&&n.has(c.href))return;let a=document.createElement(`link`);if(a.rel=u?`stylesheet`:t,u||(a.as=`script`),a.crossOrigin=``,a.href=c.href,l&&a.setAttribute(`nonce`,l),i&&delete r[c.href],i?.isConnected?i.replaceWith(a):document.head.appendChild(a),u)return new Promise((e,t)=>{let n=i=>{a.removeEventListener(`load`,n),a.removeEventListener(`error`,n),i.type===`error`?(r[c.href]=a,t(Error(`Unable to preload CSS for ${c}`))):e(i)};a.addEventListener(`load`,n),a.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function c(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return s.then(t=>{for(let e of t||[])e.status===`rejected`&&c(e.reason);return e().catch(c)})},o=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),s=e=>`<ul>${e.map(e=>`<li>${o(e)}</li>`).join(``)}</ul>`;document.querySelector(`#app`).innerHTML=`
  <header class="nav">
    <a class="nav-name" href="#top">${o(e.name)}</a>
    <nav aria-label="Sections">
      <a href="#projects">Projects</a>
      <a href="#experience">Experience</a>
      <a href="#skills">Skills</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section class="hero" id="top">
      <h1>${e.name.split(` `).map(e=>`<span>${o(e)}</span>`).join(` `)}</h1>
      <p class="role">${o(e.role)}</p>
      <p class="intro">${o(e.intro)}</p>
      <p class="actions">
        <a class="button" href="#projects">See projects</a>
        <a class="link" href="${o(e.github)}" target="_blank" rel="noreferrer">GitHub</a>
      </p>
    </section>

    <section class="about" id="about">
      <h2 class="sr-only">About</h2>
      ${e.about.map(e=>`<p>${o(e)}</p>`).join(``)}
    </section>

    <section id="projects">
      <h2>Projects</h2>
      ${e.projects.map(e=>`
        <article class="project">
          <div class="project-head">
            <h3>${o(e.title)}</h3>
            <p>${o(e.subtitle)}</p>
          </div>
          <div class="project-body">
            ${e.figures?`<dl class="figures">${e.figures.map(([e,t])=>`<div><dt>${o(t)}</dt><dd>${o(e)}</dd></div>`).join(``)}</dl>`:``}
            ${s(e.points)}
            <p class="tech">${o(e.tech)}</p>
          </div>
        </article>`).join(``)}
    </section>

    <section id="experience">
      <h2>Experience</h2>
      ${e.experience.map(e=>`
        <article class="job">
          <div>
            <h3>${o(e.role)}</h3>
            <p>${o(e.place)}</p>
            <p class="dates">${o(e.dates)}</p>
          </div>
          ${s(e.points)}
        </article>`).join(``)}
    </section>

    <section id="skills">
      <h2>Skills</h2>
      <dl class="skills">
        ${e.skills.map(([e,t])=>`<div><dt>${o(e)}</dt><dd>${o(t)}</dd></div>`).join(``)}
      </dl>
    </section>

    <section class="learning" id="education">
      <div>
        <h2>Education</h2>
        <h3>${o(e.education.degree)}</h3>
        <p>${o(e.education.place)}</p>
        <p class="dates">${o(e.education.dates)}</p>
        <p>${o(e.education.note)}</p>
      </div>
      <div>
        <h2>Certifications</h2>
        <ul class="plain">${e.certifications.map(e=>`<li>${o(e)}</li>`).join(``)}</ul>
      </div>
    </section>

    <section class="contact" id="contact">
      <h2>Get in touch</h2>
      <a class="mail" href="mailto:${o(e.email)}">${o(e.email)}</a>
      <p>
        <a class="link" href="${o(e.github)}" target="_blank" rel="noreferrer">GitHub</a>
      </p>
    </section>
  </main>`,location.hash.length>1&&document.getElementById(location.hash.slice(1))?.scrollIntoView(),a(async()=>{let{startScene:e}=await import(`./scene-B-3ZCALM.js`);return{startScene:e}},[],import.meta.url).then(({startScene:e})=>e(document.querySelector(`#scene`))).catch(e=>console.warn(`3D background unavailable:`,e));