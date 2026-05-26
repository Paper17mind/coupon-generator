      const defaultConfig = {
        kupon_title: "Kupon Qurban",
        panitia: "Panitia Qurban",
        masjid: "Mesjid At Taubah",
        hari: "Rabu",
        tanggal: "27 Mei 2026",
        label_nomor: "Nomor",
        mulai_nomor: 1,
        sapi_list: [
          {
            nama: "Sapi 1",
            peserta: [],
          },
          {
            nama: "Sapi 2",
            peserta: [],
          },
          {
            nama: "Sapi 3",
            peserta: [],
          },
        ],
        jumlah_kupon: 8,
        logo_url: "",
      };

      let appConfig = JSON.parse(JSON.stringify(defaultConfig));

      // Load config yang tersimpan di LocalStorage
      try {
        const saved = localStorage.getItem("kuponConfigPro");
        if (saved) {
          appConfig = JSON.parse(saved);
        }
      } catch (e) {
        console.error("Gagal meload pengaturan lokal", e);
      }

      function initApp() {
        renderConfigForm();
        renderCoupons();
      }

      function renderConfigForm() {
        document.getElementById("cfg-kupon_title").value =
          appConfig.kupon_title || "";
        document.getElementById("cfg-panitia").value = appConfig.panitia || "";
        document.getElementById("cfg-masjid").value = appConfig.masjid || "";
        document.getElementById("cfg-hari").value = appConfig.hari || "";
        document.getElementById("cfg-tanggal").value = appConfig.tanggal || "";
        document.getElementById("cfg-label_nomor").value =
          appConfig.label_nomor || "";
        document.getElementById("cfg-mulai_nomor").value =
          appConfig.mulai_nomor || 1;
        document.getElementById("cfg-jumlah_kupon").value =
          appConfig.jumlah_kupon || 1;
        // document.getElementById("cfg-logo_url")?.value =
        //   appConfig.logo_url || "";

        renderSapiEditor();
      }

      function renderSapiEditor() {
        const container = document.getElementById("sapi-container");
        container.innerHTML = "";

        if (!appConfig.sapi_list) appConfig.sapi_list = [];

        appConfig.sapi_list.forEach((sapi, index) => {
          const div = document.createElement("div");
          div.className = "sapi-item";
          div.innerHTML = `
                    <div class="sapi-header">
                        <input type="text" value="${sapi.nama}" onchange="updateSapiName(${index}, this.value)">
                        <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 0.75rem; color: #ef4444; border-color: #fee2e2; background: #fef2f2;" onclick="removeSapi(${index})">Hapus</button>
                    </div>
                    <textarea rows="2" style="width: 100%; box-sizing: border-box; resize: vertical; padding: 10px; border: 1px solid var(--border); border-radius: 6px; font-family: inherit; font-size: 0.85rem; background: white;" placeholder="Peserta (pisahkan dgn koma)..." onchange="updatePeserta(${index}, this.value)">${(sapi.peserta || []).join(", ")}</textarea>
                `;
          container.appendChild(div);
        });
      }

      function updateConfig(key, value) {
        appConfig[key] = value;
        saveAndRender();
      }

      function updateSapiName(index, value) {
        appConfig.sapi_list[index].nama = value;
        saveAndRender();
      }

      function updatePeserta(index, value) {
        appConfig.sapi_list[index].peserta = value
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s);
        saveAndRender();
      }

      function addSapi() {
        appConfig.sapi_list.push({
          nama: `Sapi ${appConfig.sapi_list.length + 1}`,
          peserta: [],
        });
        renderSapiEditor();
        saveAndRender();
      }

      function removeSapi(index) {
        if (confirm("Hapus sapi ini?")) {
          appConfig.sapi_list.splice(index, 1);
          renderSapiEditor();
          saveAndRender();
        }
      }

      function resetConfig() {
        if (
          confirm("Apakah Anda yakin ingin mereset semua pengaturan ke awal?")
        ) {
          appConfig = JSON.parse(JSON.stringify(defaultConfig));
          renderConfigForm();
          saveAndRender();
        }
      }

      function saveAndRender() {
        localStorage.setItem("kuponConfigPro", JSON.stringify(appConfig));
        renderCoupons();
      }

      function renderCoupons() {
        const previewArea = document.getElementById("preview-area");
        previewArea.innerHTML = "";

        const COUPONS_PER_PAGE = 10;
        let currentPage = null;
        let count = parseInt(appConfig.jumlah_kupon) || 0;
        let offset = parseInt(appConfig.mulai_nomor) || 1;

        for (let i = 1; i <= count; i++) {
          if ((i - 1) % COUPONS_PER_PAGE === 0) {
            currentPage = document.createElement("div");
            currentPage.className = "page-container";
            previewArea.appendChild(currentPage);
          }

          let logoHtml = `<img src="./assets/cow.png" alt="Logo">`;

          let sapiHtml = "";
          if (appConfig.sapi_list) {
            for (let s of appConfig.sapi_list) {
              let pesertaHtml = "";
              if (s.peserta) {
                for (let p of s.peserta) {
                  pesertaHtml += `<div class="peserta-name">${p}</div>`;
                }
              }
              sapiHtml += `
                        <div class="sapi-group">
                            <div class="sapi-title">${s.nama}</div>
                            ${pesertaHtml}
                        </div>`;
            }
          }
          let currentNum = offset + i - 1;
          let numStr = currentNum.toString().padStart(3, "0");

          let couponHtml = `
                <div class="coupon">
                    <div class="coupon-accent"></div>
                    <div class="col-left">
                        <div class="header-row">
                            <div class="kupon-title">${appConfig.kupon_title || "KUPON"}</div>
                            <div class="logo-box">${logoHtml}</div>
                        </div>

                        <div class="info-box">
                            <div class="info-title">
                                ${appConfig.panitia || ""}<br>
                                <span style="font-weight: 500; color: var(--primary);">${appConfig.masjid || ""}</span>
                            </div>
                            <div class="info-date">
                                <span><strong>Hari:</strong> ${appConfig.hari || ""}</span>
                                <span><strong>Tgl:</strong> ${appConfig.tanggal || ""}</span>
                            </div>
                        </div>

                        <div class="nomor-box">
                            <div class="nomor-label">${appConfig.label_nomor || "NOMOR"}</div>
                            <div class="nomor-input">${numStr}</div>
                        </div>
                    </div>

                    <div class="col-right">
                        ${sapiHtml}
                    </div>
                </div>`;

          currentPage.innerHTML += couponHtml;
        }
      }

      window.onload = initApp;
