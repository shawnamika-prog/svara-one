(()=> {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const seedScenes = () => [];
  // Let CSS constrain the image to its thumbnail; avoid intrinsic-pixel sizing
  // that can leave a successfully loaded blob invisible in the grid layout.
  const fitBrandThumbnail = (img) => {
    if (!img) return;
    img.style.setProperty('display', 'block', 'important');
    img.style.setProperty('width', '100%', 'important');
    img.style.setProperty('height', '100%', 'important');
    img.style.setProperty('max-width', '100%', 'important');
    img.style.setProperty('max-height', '100%', 'important');
    img.style.setProperty('object-fit', 'contain', 'important');
    img.style.setProperty('object-position', 'center', 'important');
  };
  const style = document.createElement('style');
  style.id='svaraVideoWorkspaceStyle';
  style.textContent = `
    .sv-video{color:#e5edf8;display:grid;gap:14px;min-width:0;font-family:Inter,system-ui,sans-serif}
    .sv-video *{box-sizing:border-box}.sv-card{background:linear-gradient(180deg,#0b1220,#080e18);border:1px solid #ffffff12;border-radius:15px;min-width:0;overflow:hidden}
    .sv-vhead{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:17px 19px;border-bottom:1px solid #ffffff0c;flex-wrap:wrap}.sv-workflow-label{padding-top:13px}
    .sv-eyebrow{font-size:9px;letter-spacing:.17em;font-weight:800;color:#65a7ff}.sv-vhead h2{font-size:22px;letter-spacing:-.04em;margin:5px 0}.sv-vhead p{font-size:11px;color:#8294aa;margin:0;line-height:1.5}
    .sv-actions{display:flex;gap:7px;flex-wrap:wrap}.sv-btn{border:1px solid #ffffff16;border-radius:9px;background:#101a29;color:#c4d3e4;padding:9px 12px;font:700 10px Inter,system-ui;cursor:pointer}.sv-btn:hover{border-color:#4c8cff88;color:white}.sv-btn.primary{border-color:#4c8cff;background:linear-gradient(110deg,#2675ee,#438dff);color:white}.sv-btn:disabled{opacity:.5;cursor:wait}
        .sv-btn.is-generating{cursor:default;pointer-events:none;opacity:1;display:inline-flex;align-items:center;justify-content:center;gap:9px}
    .sv-generation-spinner{width:13px;height:13px;flex:0 0 13px;border:2px solid #ffffff55;border-top-color:#fff;border-radius:50%;display:inline-block;animation:sv-generation-spin .75s linear infinite}
    @keyframes sv-generation-spin{to{transform:rotate(360deg)}}
    .sv-beat-art{position:relative;display:block;overflow:hidden;aspect-ratio:16/9;border-radius:9px;background:#101b30}
    .sv-beat-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .sv-beat-art b{position:absolute;z-index:1;top:8px;left:8px}
    .sv-beat-detail-art{width:100%;aspect-ratio:16/9;margin:12px 0;overflow:hidden;border-radius:10px;background:#101b30}
    .sv-beat-detail-art img{display:block;width:100%;height:100%;object-fit:cover}
    .sv-canvas-preview-art[data-environment-main-preview]{aspect-ratio:16/9}
    [data-environment-main-preview]>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;cursor:zoom-in}
    .sv-artwork-zoom{position:absolute;z-index:4;right:12px;top:12px;width:34px;height:34px;border:1px solid #ffffff66;border-radius:9px;background:#07101dcc;color:#fff;font-size:22px;line-height:1;display:grid;place-items:center;cursor:zoom-in;backdrop-filter:blur(8px)}
    .sv-beat-art{cursor:zoom-in}
    .sv-artwork-zoom-glyph{position:absolute;z-index:3;right:8px;top:8px;width:27px;height:27px;display:grid;place-items:center;border-radius:8px;background:#07101dcc;border:1px solid #ffffff66;color:white;font-style:normal;font-size:19px;line-height:1;pointer-events:none}
    .sv-artwork-lightbox{position:fixed;z-index:100000;inset:0;display:grid;place-items:center;padding:18px;background:#020611f2;backdrop-filter:blur(12px)}
    .sv-reel,.sv-reel *{box-sizing:border-box}
    .sv-reel{width:min(1700px,97vw);height:calc(100vh - 28px);max-height:calc(100vh - 28px);min-height:0;min-width:0;overflow:hidden;padding:14px 26px 10px;border:1px solid #8b83ff;border-radius:22px;background:radial-gradient(ellipse at 50% 0%,#1a2038 0,#0d1424 48%,#070d19 100%);box-shadow:0 0 0 1px #ffffff10,0 25px 100px #000d,0 0 35px #6655ff24;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;align-content:stretch;gap:8px}
    .sv-reel-head{display:flex;align-items:center;justify-content:space-between;gap:16px;min-width:0}
    .sv-reel-title{display:flex;align-items:center;gap:12px;min-width:220px}
    .sv-reel-film-icon{font-size:34px;color:#b9a0ff}
    .sv-reel-title h3{margin:0;color:#f5f4ff;font-size:18px}
    .sv-reel-title p{margin:4px 0 0;color:#b5bfd5;font-size:11px}
    .sv-reel-close{width:40px;height:40px;flex:none;border:1px solid #ffffff30;border-radius:50%;background:#0b1427;color:#fff;font-size:26px;cursor:pointer}
    .sv-reel-counter-top{justify-self:center;padding:7px 15px;border:1px solid #8b65e9;border-radius:20px;background:#11162a;color:#bdf7ff;font-size:12px;font-weight:700;letter-spacing:.04em}
    .sv-reel-stage{min-height:0;min-width:0;height:100%;display:grid;grid-template-columns:42px minmax(0,1.2fr) minmax(0,.9fr) 42px;gap:18px;align-items:center}
    .sv-reel-image-wrap{position:relative;min-width:0;min-height:0;width:100%;height:auto;max-height:100%;aspect-ratio:16/9;justify-self:stretch;align-self:center;overflow:hidden;border:1px solid #8b65e9;border-radius:17px;background:#050914}
    .sv-reel-image-wrap>img{display:block;width:100%;height:100%;object-fit:contain;background:#050914}
    .sv-reel-arrow{width:42px;height:46px;border:1px solid #58647b;border-radius:50%;background:#101a2b;color:#fff;font-size:30px;line-height:1;cursor:pointer;display:grid;place-items:center;justify-self:center}
    .sv-reel-arrow:disabled{opacity:.35;cursor:default}
    .sv-reel-info{min-width:0;padding:20px 8px;text-align:left;align-self:center}
    .sv-reel-info>span{display:block;color:#bb91ff;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-bottom:12px}
    .sv-reel-info>strong{display:block;margin:0 0 16px;color:#f7f8fc;font-size:clamp(21px,2vw,32px);line-height:1.2;text-align:left}
    .sv-reel-info>p{margin:0;color:#d0d7e3;font-size:clamp(13px,1vw,17px);max-width:100%;line-height:1.65;text-align:left}
    .sv-reel-filmstrip-wrap{position:relative;width:min(1320px,100%);min-width:0;justify-self:center;padding:11px 8px;border:0;border-radius:0;background:transparent}
    .sv-reel-filmstrip-wrap:before,.sv-reel-filmstrip-wrap:after{content:'';position:absolute;left:0;right:0;height:7px;opacity:.3;background:repeating-linear-gradient(90deg,#303b4d 0 8px,transparent 8px 20px);pointer-events:none}
    .sv-reel-filmstrip-wrap:before{top:1px}.sv-reel-filmstrip-wrap:after{bottom:1px}
    .sv-reel-filmstrip{display:flex;gap:10px;overflow-x:auto;scrollbar-color:#7862e8 #202b3b;scrollbar-width:thin;padding:6px 2px 9px;scroll-behavior:smooth}
    .sv-reel-filmstrip::-webkit-scrollbar{height:8px}
    .sv-reel-filmstrip::-webkit-scrollbar-track{background:#202b3b;border-radius:20px}
    .sv-reel-filmstrip::-webkit-scrollbar-thumb{background:linear-gradient(90deg,#6554d9,#9b78ff);border:2px solid #202b3b;border-radius:20px}
    .sv-reel-thumb{flex:0 0 112px;min-width:0;padding:0;border:1px solid #344156;border-radius:9px;background:#080e1b;color:#cbd5e1;cursor:pointer;overflow:hidden}
    .sv-reel-thumb.active{border:2px solid #a78bfa;box-shadow:0 0 0 2px #8b5cf533,0 0 15px #8b5cf655}
    .sv-reel-thumb-image{display:block;aspect-ratio:16/9;overflow:hidden}
    .sv-reel-thumb img{width:100%;height:100%;display:block;object-fit:cover}
    .sv-reel-thumb small{display:block;padding:5px;font-size:9px;color:#48e6d1;font-weight:700;letter-spacing:.08em}
    .sv-reel-dots{display:flex;justify-content:center;gap:9px}
    .sv-reel-dots button{width:8px;height:8px;padding:0;border:0;border-radius:50%;background:#67749a;cursor:pointer}
    .sv-reel-dots button.active{background:#c084fc;box-shadow:0 0 10px #c084fc}
    @media(max-width:760px){.sv-artwork-lightbox{padding:8px}.sv-reel{width:calc(100vw - 16px);height:calc(100vh - 16px);max-height:calc(100vh - 16px);padding:10px;gap:7px;grid-template-rows:auto auto minmax(0,1fr) auto}.sv-reel-title{min-width:0}.sv-reel-film-icon{font-size:25px}.sv-reel-title h3{font-size:15px}.sv-reel-title p{font-size:9px}.sv-reel-close{width:34px;height:34px}.sv-reel-counter-top{font-size:10px;padding:5px 12px}.sv-reel-stage{grid-template-columns:30px minmax(0,1fr) 30px;grid-template-rows:minmax(150px,1fr) auto;gap:8px}.sv-reel-image-wrap{grid-column:2;grid-row:1;width:100%;height:auto;max-height:100%;max-width:100%;aspect-ratio:16/9}.sv-reel-info{grid-column:2;grid-row:2;padding:8px 2px;text-align:left}.sv-reel-info>span{font-size:10px;margin-bottom:5px}.sv-reel-info>strong{font-size:18px;margin-bottom:7px}.sv-reel-info>p{font-size:11px;line-height:1.5}.sv-reel-arrow.prev{grid-column:1;grid-row:1}.sv-reel-arrow.next{grid-column:3;grid-row:1}.sv-reel-thumb{flex-basis:84px}}
    .sv-scene-beats{margin:14px 0 4px;padding:0;border:0;border-top:1px solid #7770d644;border-radius:0;background:transparent}
    @media(max-width:760px){.sv-reel{padding:14px;gap:10px}.sv-reel-head{flex-wrap:wrap}.sv-reel-title{min-width:0;flex:1}.sv-reel-filters{order:3;width:100%;margin:0}.sv-reel-filters button{flex:1;padding:8px 5px;font-size:9px}.sv-reel-stage{grid-template-columns:30px minmax(0,1fr) 30px;gap:5px}.sv-reel-arrow{width:30px;height:36px;font-size:23px}.sv-reel-image-wrap{height:48vh}.sv-reel-caption{padding:30px 12px 12px}.sv-reel-caption strong{font-size:14px}.sv-reel-caption p{font-size:10px;max-width:100%}.sv-reel-thumb{flex-basis:84px}.sv-reel-close{width:34px;height:34px}}
    .sv-mode{display:flex;gap:3px;background:#080e18;border:1px solid #ffffff14;border-radius:10px;padding:3px}.sv-mode button{border:0;background:transparent;color:#8da0b5;border-radius:7px;padding:8px 10px;font:600 9px Inter;cursor:pointer}.sv-mode button.active{background:#183d73;color:#bcd9ff;box-shadow:inset 0 0 0 1px #4b8cff66}
    .sv-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;padding:14px 16px}.sv-step{display:flex;align-items:center;gap:8px;min-width:0;color:#8092a8;font-size:10px}.sv-step b{display:grid;place-items:center;width:27px;height:27px;flex:none;border-radius:50%;background:#263448;color:#bdcce0}.sv-step.active b,.sv-step.done b{background:#277cf5;color:#fff}.sv-step span{display:block;min-width:0}.sv-step strong{display:block;color:#dbe7f6;font-size:10px}.sv-step small{display:block;color:#73879d;font-size:8px;margin-top:3px}
    .sv-workflow{padding:0 16px 15px;display:grid;gap:10px}.sv-workflow-label{font-size:9px;letter-spacing:.14em;font-weight:800;color:#778ba7}.sv-workflow-rail{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;align-items:start}.sv-guided-rail .sv-workflow-step{display:flex;align-items:center;justify-content:flex-start;gap:12px;padding:12px;border:1px solid #ffffff12;border-radius:12px;background:#0a1220;text-align:left}.sv-guided-rail .sv-workflow-step:before{display:none}.sv-guided-rail .sv-workflow-step>span:last-child{display:grid;gap:4px}.sv-guided-rail .sv-workflow-step strong{font-size:12px}.sv-guided-rail .sv-workflow-step small{display:block;color:#8496ad;font-size:9px;line-height:1.4}.sv-guided-rail .sv-workflow-step.active{border-color:#8177ff;background:linear-gradient(135deg,#171936,#0a1220)}.sv-guided-rail .sv-workflow-step.done{border-color:#327f75;background:#102a2b}.sv-guided-status{margin:0 16px 14px;color:#91a4b8;font-size:10px;line-height:1.5}.sv-workflow-step{position:relative;display:grid;justify-items:center;align-content:start;gap:6px;padding:0 4px;border:0;background:none;color:#74869e;cursor:pointer;min-width:0;text-align:center}.sv-workflow-step:before{content:'';position:absolute;height:2px;background:#273449;left:calc(50% + 16px);right:calc(-50% + 16px);top:14px;z-index:0;pointer-events:none}.sv-workflow-step:last-child:before{display:none}.sv-workflow-step.done:before,.sv-workflow-step.active:before{background:#635bdf}.sv-workflow-dot{position:relative;z-index:1;display:grid;place-items:center;width:29px;height:29px;border-radius:50%;border:1px solid #35445c;background:#0b1220;box-shadow:0 0 0 3px #0b1220;color:#91a2ba;font-size:10px;font-weight:800}.sv-workflow-step.active .sv-workflow-dot{border-color:#8b83ff;background:#5146c9;color:white;box-shadow:0 0 0 4px #635bdf22}.sv-workflow-step.done .sv-workflow-dot{border-color:#327f75;background:#123c3b;color:#7ee7d0}.sv-workflow-step strong{display:block;font-size:9px;line-height:1.25;color:#b8c5d7;font-weight:650;overflow-wrap:anywhere}.sv-workflow-step.active strong{color:#e4e5ff}.sv-workflow-step:disabled{cursor:not-allowed;opacity:.55}.sv-workflow-step:disabled .sv-workflow-dot{background:#080d15}.sv-workflow-status{font-size:9px;color:#8ea0b6;line-height:1.4}.sv-workflow-status strong{color:#cbd5e1;font-weight:700}.sv-accordion.workflow-locked{display:none!important}.sv-accordion.workflow-current{border-color:#635bdf55}.sv-workflow-actions{display:flex;gap:8px;flex-wrap:wrap}.sv-workflow-actions .sv-btn{font-size:10px}.sv-workflow-actions .sv-btn.skip{background:transparent;border-color:#ffffff20;color:#9eacc0}
    @media(max-width:760px){.sv-workflow{padding:12px}.sv-workflow-rail{grid-template-columns:repeat(3,minmax(145px,1fr));overflow-x:auto;padding:2px 0 7px}.sv-workflow-step strong{font-size:9px}.sv-workflow-status{font-size:9px}.sv-guided-status{margin:0 12px 12px}}

    .sv-video-page-heading{align-items:flex-start}.sv-video-heading-copy{display:flex;flex-direction:column;gap:8px;min-width:0}.sv-video-heading-copy [data-video-heading-copy][hidden]{display:none!important}.sv-video-collapse{display:inline-flex;align-items:center;justify-content:center;gap:5px;border:0;background:transparent;color:#a9a0ff;padding:8px 2px;font:400 11px Inter,system-ui,sans-serif;white-space:nowrap;cursor:pointer}.sv-video-collapse:hover{color:#d4d0ff}.sv-video-collapse,.sv-accordion-chevron{color:#a5b4fc!important}.sv-video-collapse:hover,.sv-accordion-head:hover .sv-accordion-chevron:after{color:#c7c5ff!important}.sv-collapse-arrow{font-size:14px;line-height:1}.sv-actions [data-projects-refresh] svg,.sv-actions [data-video-new] svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.sv-actions [data-projects-refresh],.sv-actions [data-video-new]{display:inline-flex;align-items:center;justify-content:center;gap:7px}.sv-projects-list[hidden]{display:none!important}.sv-projects-panel[data-projects-collapsed="true"] .sv-vhead{border-bottom-color:transparent}
    .sv-projects-panel .sv-vhead{border-bottom:1px solid #ffffff0c}.sv-projects-list{display:grid;gap:8px;padding:14px 16px}.sv-project-row{display:flex;align-items:center;gap:12px;padding:12px;border:1px solid #ffffff12;border-radius:10px;background:#0a1220;min-width:0}.sv-project-icon{display:grid;place-items:center;flex:none;width:38px;height:38px;border-radius:9px;background:#25234b;color:#c7d2fe;font-size:17px}.sv-project-copy{min-width:0;flex:1}.sv-project-copy strong{display:block;font-size:12px;color:#e5edf8;overflow-wrap:anywhere}.sv-project-copy small{display:block;margin-top:5px;color:#879ab1;font-size:9px;line-height:1.5}.sv-project-actions{display:flex;gap:6px;flex-wrap:wrap}.sv-project-actions .sv-btn{padding:8px 10px}.sv-project-empty{padding:18px;border:1px dashed #ffffff1f;border-radius:10px;color:#8ea0b6;font-size:11px;line-height:1.6;text-align:center}.sv-project-actions .danger{background:#261418;border-color:#71313b;color:#ff8f9b}.sv-project-actions .danger:hover{background:#30171d;border-color:#8a3c48;color:#ffabb4}.sv-delete-project-modal{max-width:440px;border-color:#75404a;box-shadow:0 25px 90px #000d,0 0 35px #5b233522}.sv-delete-project-mark{display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:#4a202b;border:1px solid #a84858;color:#ffb7c0;font-size:21px;font-weight:800;margin-bottom:14px}.sv-delete-project-modal h3{font-size:17px;color:#f1f5ff}.sv-delete-project-modal p{margin:0;color:#a8b6c9;font-size:12px;line-height:1.7}.sv-delete-project-modal p strong{color:#f1f5ff;overflow-wrap:anywhere}.sv-delete-project-modal .sv-modal-foot{margin-top:22px}.sv-btn-danger{background:#7f2635!important;border:1px solid #b84b5d!important;color:#fff!important}.sv-btn-danger:hover{background:#9b2e40!important}
.sv-saved-reference-list{display:grid;gap:6px;margin-top:8px}.sv-saved-reference-list>small{font-size:9px;color:#93a6bd}.sv-saved-reference{display:flex;align-items:center;gap:7px;flex-wrap:wrap;padding:7px 9px;border:1px solid #ffffff12;border-radius:8px;background:#0a1220}.sv-saved-reference span{flex:1;min-width:120px;font-size:10px;color:#cbd5e1;overflow-wrap:anywhere}.sv-saved-reference .sv-btn{padding:6px 8px;font-size:9px;text-decoration:none}
.sv-project-actions .danger:hover{border-color:#bd485a}
    .sv-main{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(310px,.85fr);gap:14px;align-items:start}.sv-scenes{display:grid;gap:10px}.sv-scene{display:grid;grid-template-columns:minmax(190px,29%) minmax(0,1fr) 112px;gap:12px;padding:10px;border:1px solid #ffffff12;background:#0a1220;border-radius:12px;cursor:pointer;min-width:0}.sv-scene.selected{border-color:#428bff99;box-shadow:inset 0 0 0 1px #428bff24}.sv-thumb{position:relative;display:grid;place-items:center;aspect-ratio:16/9;min-height:110px;border-radius:8px;overflow:hidden;background:radial-gradient(ellipse at 65% 15%,#284c7b,#111f37 45%,#070d18 80%);border:1px solid #ffffff10;color:#7c9fc9}.sv-thumb img,.sv-thumb video{width:100%;height:100%;position:absolute;inset:0;object-fit:cover}.sv-thumb span{position:relative;font-size:28px;z-index:1;text-shadow:0 2px 15px #000}.sv-number{position:absolute;z-index:2;left:7px;top:7px;background:#267cf5;color:#fff;border-radius:6px;padding:5px 7px;font-size:10px;font-weight:800}.sv-scene-info{min-width:0;padding:3px 0}.sv-scene-info h3{font-size:12px;margin:0 0 7px;line-height:1.4;color:#edf4ff}.sv-scene-info p{font-size:10px;color:#8da0b5;line-height:1.5;margin:0 0 9px}.sv-meta{display:flex;gap:5px;flex-wrap:wrap}.sv-chip{padding:5px 7px;border-radius:6px;background:#101d2d;border:1px solid #ffffff0b;color:#8fa7c0;font-size:8px;white-space:nowrap}.sv-chip.status{color:#e4c48a}.sv-chip.ready{color:#60e0c9}.sv-mini-assets{display:flex;gap:5px;margin-top:9px;flex-wrap:wrap}.sv-mini-assets button{border:1px solid #ffffff12;border-radius:7px;background:#0c1725;color:#9aadc1;padding:6px 7px;font-size:8px;cursor:pointer}.sv-mini-assets button:hover{color:#fff;border-color:#428bff66}.sv-scene-actions{display:grid;align-content:start;gap:5px}.sv-scene-actions .sv-btn{padding:8px 5px;font-size:9px}.sv-add{border:1px dashed #3984fa88;border-radius:10px;background:#0b1422;color:#81b5ff;padding:13px;text-align:center;width:100%;cursor:pointer;font:700 10px Inter}.sv-add:hover{background:#10203a}
    .sv-right{display:grid;gap:12px;min-width:0}.sv-preview{padding:12px}.sv-preview-head{display:flex;align-items:center;justify-content:space-between;padding:2px 2px 10px}.sv-preview-head strong{font-size:12px}.sv-preview-stage{aspect-ratio:16/9;display:grid;place-items:center;position:relative;overflow:hidden;border-radius:9px;background:radial-gradient(ellipse at 50% 15%,#244a79,#101a2b 55%,#050a12);border:1px solid #ffffff12}.sv-preview-stage img,.sv-preview-stage video{width:100%;height:100%;object-fit:contain}.sv-preview-placeholder{text-align:center;padding:20px;color:#8ea5c0}.sv-preview-placeholder b{font-size:25px;display:block;margin-bottom:10px}.sv-preview-placeholder span{display:block;font-size:10px;line-height:1.5}
    .sv-tabs{display:flex;border-bottom:1px solid #ffffff12;overflow:auto}.sv-tabs button{flex:1;min-width:64px;padding:11px 7px;border:0;border-bottom:2px solid transparent;background:transparent;color:#8194aa;font:600 9px Inter;cursor:pointer}.sv-tabs button.active{color:#8fc0ff;border-bottom-color:#3987ff;background:#0d1727}
    .sv-settings{padding:14px;display:grid;gap:12px}.sv-field{display:grid;gap:6px;min-width:0}.sv-field label{font-size:9px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#8196ad}.sv-field input,.sv-field textarea,.sv-field select{width:100%;min-width:0;border:1px solid #ffffff14;border-radius:8px;background:#060d17;color:#e4edf8;padding:10px;font:11px/1.5 Inter,system-ui;outline:none}.sv-field textarea{min-height:94px;resize:vertical}
/* SvaraONE-native scrollbars for multiline text inputs (no Bootstrap). */
.sv-field textarea,.sv-refine-panel textarea{scrollbar-width:thin;scrollbar-color:#45418f #080f1c}
.sv-field textarea::-webkit-scrollbar,.sv-refine-panel textarea::-webkit-scrollbar{width:8px;height:8px}
.sv-field textarea::-webkit-scrollbar-track,.sv-refine-panel textarea::-webkit-scrollbar-track{background:#080f1c;border-radius:8px}
.sv-field textarea::-webkit-scrollbar-thumb,.sv-refine-panel textarea::-webkit-scrollbar-thumb{background:#45418f;border:2px solid #080f1c;border-radius:8px}
.sv-field textarea::-webkit-scrollbar-thumb:hover,.sv-refine-panel textarea::-webkit-scrollbar-thumb:hover{background:#7168e8}
.sv-field input:focus,.sv-field textarea:focus,.sv-field select:focus{border-color:#438cff88;box-shadow:0 0 0 2px #438cff12}.sv-two{display:grid;grid-template-columns:1fr 1fr;gap:9px}.sv-asset-row{display:flex;align-items:center;gap:9px;border:1px solid #ffffff10;border-radius:9px;background:#0a1422;padding:10px}.sv-asset-icon{width:30px;height:30px;display:grid;place-items:center;background:#14243a;border-radius:7px;color:#83b6ff;flex:none}.sv-asset-copy{min-width:0;flex:1}.sv-asset-copy strong{display:block;font-size:10px}.sv-asset-copy small{display:block;font-size:8px;color:#758ba2;margin-top:3px;overflow-wrap:anywhere}.sv-status{padding:10px;border:1px solid #ffffff10;background:#070d16;border-radius:8px;color:#91a4b8;font-size:9px;line-height:1.5;overflow-wrap:anywhere}.sv-status.error{color:#ffaaaa;border-color:#70313a}.sv-status.success{color:#7de3d0;border-color:#1b6c63}.sv-asset-placeholder{padding:15px;border:1px dashed #ffffff20;border-radius:9px;text-align:center;color:#71859c;font-size:10px;line-height:1.6}
    .sv-hidden{display:none!important}.sv-toast{color:#7ee1ce;font-size:9px;min-height:12px}.sv-modal-backdrop{position:fixed;inset:0;z-index:1500;background:#000b;display:grid;place-items:center;padding:18px}.sv-modal{width:min(520px,100%);background:#0b1422;border:1px solid #ffffff1c;border-radius:14px;padding:18px;box-shadow:0 25px 80px #000b}.sv-modal h3{margin:0 0 12px;font-size:16px}.sv-modal-foot{display:flex;justify-content:flex-end;gap:8px;margin-top:14px}
    @media(max-width:1050px){.sv-main{grid-template-columns:1fr}.sv-right{grid-template-columns:1fr 1fr;align-items:start}.sv-steps{gap:5px}.sv-step{gap:5px}}
    @media(max-width:700px){.sv-scene{grid-template-columns:110px minmax(0,1fr);gap:9px}.sv-scene-actions{grid-column:1/-1;grid-template-columns:repeat(4,minmax(0,1fr))}.sv-thumb{min-height:75px}.sv-right{grid-template-columns:1fr}.sv-steps{grid-template-columns:repeat(5,minmax(68px,1fr));overflow:auto}.sv-step small{display:none}.sv-vhead{padding:14px}.sv-vhead h2{font-size:19px}}
    @media(max-width:420px){.sv-scene{grid-template-columns:1fr}.sv-thumb{min-height:130px}.sv-scene-actions{grid-template-columns:repeat(2,minmax(0,1fr))}.sv-mode button{padding:7px 6px;font-size:8px}.sv-two{grid-template-columns:1fr}}
    
    .sv-visual-direction-summary{margin-top:18px;padding:14px;border:1px solid #ffffff12;border-radius:12px;background:linear-gradient(150deg,#111a2b,#0a111e)}.sv-visual-direction-summary-head,.sv-visual-scene-plan-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}.sv-visual-direction-summary-head h4,.sv-visual-scene-plan-head h4{margin:4px 0 5px;font-size:14px;color:#edf2ff}.sv-visual-direction-summary-head p{margin:0;color:#8fa1bb;font-size:10px;line-height:1.55}.sv-visual-no-cost{align-self:flex-start;padding:6px 8px;border:1px solid #2e8b7a55;border-radius:7px;background:#10332f;color:#91e3d0;font-size:9px;white-space:nowrap}.sv-visual-direction-pillars{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:14px 0 18px}.sv-visual-direction-pillars>div{position:relative;padding:11px 11px 10px 37px;border:1px solid #ffffff10;border-radius:9px;background:#0b1422;min-width:0}.sv-direction-pillar-icon{position:absolute;left:11px;top:12px;color:#aaa5ff;font-size:15px}.sv-visual-direction-pillars strong{display:block;font-size:10px;color:#dce6f6}.sv-visual-direction-pillars p{margin:5px 0 0;color:#8fa1b8;font-size:9px;line-height:1.55}.sv-visual-scene-plan-head{align-items:center;padding-top:13px;border-top:1px solid #ffffff10}.sv-visual-scene-plan-head>span{font-size:9px;color:#7f91aa}.sv-visual-scene-plan{display:grid;gap:7px;margin-top:10px}.sv-visual-scene-plan article{display:flex;gap:10px;padding:10px;border:1px solid #ffffff10;border-radius:9px;background:#0b1422}.sv-scene-plan-number{display:grid;place-items:center;width:28px;height:28px;flex:none;border-radius:8px;background:#28244d;color:#bcb7ff;font-size:10px;font-weight:800}.sv-visual-scene-plan article>div{min-width:0}.sv-visual-scene-plan strong{font-size:10px;color:#e3eafa}.sv-visual-scene-plan p{margin:4px 0 6px;color:#9aabc2;font-size:9px;line-height:1.5}.sv-visual-scene-plan small{font-size:8px;color:#aaa5ff;letter-spacing:.02em}.sv-visual-plan-note{margin:10px 0 0;color:#73859d;font-size:8px;line-height:1.5}@media(max-width:560px){.sv-visual-direction-pillars{grid-template-columns:1fr}.sv-visual-direction-summary{padding:10px}}
    .sv-character-preferences-toggle{display:flex;align-items:center;gap:11px;width:100%;padding:0 0 13px;border:0;background:transparent;color:inherit;text-align:left;cursor:pointer}.sv-character-preferences-toggle-copy{flex:1;min-width:0}.sv-character-preferences-toggle-copy strong{display:block;font-size:12px;color:#edf0ff}.sv-character-preferences-toggle-copy small{display:block;margin-top:3px;font-size:9px;color:#8492ae}.sv-character-preferences-chevron{color:#a9a0ff;font-size:16px;transition:transform .15s}.sv-character-preferences-toggle[aria-expanded="false"] .sv-character-preferences-chevron{transform:rotate(-90deg)}[data-character-preferences-content][hidden]{display:none!important}.sv-character-preferences-heading{text-align:center;justify-content:center}.sv-character-preferences-heading>div{width:100%}.sv-character-preferences-heading h4,.sv-character-preferences-heading p{text-align:center}.sv-character-preferences-badge{margin-left:auto}
    .sv-character-preferences{margin:0 0 15px;padding:14px;border:1px solid #7770d633;border-radius:12px;background:radial-gradient(ellipse at 100% 0%,#29245440,transparent 50%),linear-gradient(145deg,#11182b,#0a101d)}.sv-character-preferences-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:13px}.sv-character-preferences-heading h4{margin:5px 0;font-size:14px;color:#eef1ff}.sv-character-preferences-heading p{margin:0;font-size:10px;line-height:1.55;color:#94a4bd}.sv-character-preferences-badge{padding:5px 8px;border:1px solid #8177f744;border-radius:7px;background:#242148;color:#c1bcff;font-size:9px;white-space:nowrap}.sv-character-preferences-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px}.sv-character-preferences-grid .sv-field{display:flex;flex-direction:column;gap:6px;min-width:0}.sv-character-preferences-grid .sv-field>span{font-size:10px;color:#cbd5e7}.sv-character-preferences-grid select{width:100%;min-width:0;min-height:39px;padding:8px 28px 8px 10px;border:1px solid #ffffff1b;border-radius:8px;background:#0a1220;color:#e5eaff;font:inherit;font-size:10px;box-sizing:border-box}.sv-character-preferences-grid select:focus{outline:2px solid #8177f7;border-color:#8177f7}@media(max-width:560px){.sv-character-preferences{padding:11px}.sv-character-preferences-grid{grid-template-columns:1fr}.sv-character-preferences-heading{flex-direction:column}}
    /* Shared fade-ended separator treatment across Video workspace panels. */
    .sv-tabs,
    .sv-work-section:not([data-work-section="discover"]),
    .sv-work-refine .sv-refine-panel,
    .sv-visual-scene-plan-head,
    .sv-character-direction-foot,
    .sv-concept-detail,
    .sv-concept-more,
    .sv-canvas-detail-row,
    .sv-canvas-footer,
    .sv-character-section-divider{
      border-color:transparent!important;
      background-image:linear-gradient(90deg,transparent,#ffffff20 12%,#ffffff20 88%,transparent);
      background-size:100% 1px;
      background-position:top left;
      background-repeat:no-repeat;
    }
    .sv-tabs{background-image:linear-gradient(90deg,transparent,#ffffff12 12%,#ffffff12 88%,transparent);background-position:bottom left;background-size:100% 1px}
    .sv-work-section:not([data-work-section="discover"]){background-image:linear-gradient(90deg,transparent,#273449 12%,#273449 88%,transparent)}
    .sv-refine-panel{border-top-color:transparent!important}
    .sv-character-section-divider{background-image:linear-gradient(90deg,transparent,#ffffff20 12%,#ffffff20 88%,transparent)}
.sv-character-approved-card{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;width:min(100%,520px);margin:0 auto 18px;padding:12px;border:1px solid #ffffff18;border-radius:14px;background:#0b1220;box-sizing:border-box;text-align:center}.sv-character-approved-card img{display:block;width:100%;max-width:460px;max-height:560px;object-fit:contain;object-position:center;border-radius:10px}.sv-character-approved-card span{color:#7de6c1;font-size:12px;font-weight:700}.sv-environment-intro{max-width:780px;margin:8px auto 22px;text-align:center;color:#a9b7cc;line-height:1.7}.sv-character-work-section[data-character-work-section="c"]>summary{display:flex;align-items:center;width:100%;box-sizing:border-box}.sv-character-work-section[data-character-work-section="c"]>summary>span:nth-child(2){flex:1;min-width:0;text-align:center}.sv-character-work-section[data-character-work-section="c"]>summary>.sv-work-index{flex:none}.sv-character-work-section[data-character-work-section="c"]>summary>.sv-work-chevron{flex:none;margin-left:auto}
    .sv-character-work-section{border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;margin:0!important;padding:0!important}.sv-character-work-section>summary{border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important}.sv-character-work-section>.sv-work-section-content{background:transparent!important}.sv-character-casting{display:block;margin:0!important;padding:0!important;border:0!important;outline:0!important;border-radius:0!important;background:transparent!important;background-image:none!important;box-shadow:none!important}.sv-character-casting>details{display:block;border:0!important;outline:0!important;border-radius:0!important;background:transparent!important;background-image:none!important;box-shadow:none!important}.sv-character-casting>details>summary{display:flex;align-items:center;width:100%;box-sizing:border-box}.sv-character-casting>details>summary::-webkit-details-marker{display:none}.sv-character-casting>details>summary::marker{content:""}.sv-character-casting>details>.sv-work-section-content{display:block;border:0!important;outline:0!important;border-radius:0!important;background:transparent!important;background-image:none!important;box-shadow:none!important}.sv-character-work-section>summary{padding:14px 3px}.sv-character-work-section>.sv-work-section-content{padding:0 2px 15px}.sv-character-work-section .sv-accordion-intro{margin:0 0 14px}.sv-character-work-section .sv-character-preferences-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px;margin-bottom:14px}.sv-character-work-section .sv-character-preferences-grid .sv-field{display:flex;flex-direction:column;gap:6px;min-width:0}.sv-character-work-section .sv-character-preferences-grid .sv-field>span{font-size:10px;color:#cbd5e7}.sv-character-work-section .sv-character-preferences-grid select{width:100%;min-width:0;min-height:39px;padding:8px 28px 8px 10px;border:1px solid #ffffff1b;border-radius:8px;background:#0a1220;color:#e5eaff;font:inherit;font-size:10px;box-sizing:border-box}.sv-character-work-section .sv-character-preferences-grid select:focus{outline:2px solid #8177f7;border-color:#8177f7}.sv-character-work-section[open]>summary .sv-work-index{background:#28245b;border-color:#6259c9}@media(max-width:560px){.sv-character-work-section .sv-character-preferences-grid{grid-template-columns:1fr}}
    .sv-character-section-head{margin:0;padding:0}.sv-character-section-toggle{display:flex;align-items:center;gap:12px;width:100%;padding:8px 2px 14px;border:0;background:transparent;color:inherit;text-align:left;cursor:pointer}.sv-character-section-letter{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,#35317b,#171d3a);border:1px solid #8177f755;color:#c9c6ff;font-size:12px;font-weight:800}.sv-character-section-title{flex:1;min-width:0}.sv-character-section-title strong{display:block;color:#edf0ff;font-size:14px}.sv-character-section-title small{display:block;margin-top:4px;color:#8492ae;font-size:10px;letter-spacing:.04em}.sv-character-section-chevron{color:#a9a0ff;font-size:17px;transition:transform .15s}.sv-character-section-toggle[aria-expanded="false"] .sv-character-section-chevron{transform:rotate(-90deg)}[data-character-section-content][hidden]{display:none!important}.sv-character-section-divider{height:1px;margin:16px 0;background:linear-gradient(90deg,transparent,#ffffff20 12%,#ffffff20 88%,transparent)}.sv-character-direction{padding:0;border:0;border-radius:0;background:transparent;box-shadow:none}.sv-character-direction .sv-character-preferences{margin-top:0}.sv-character-direction .sv-character-preferences-toggle{display:none}.sv-character-direction .sv-character-preferences-heading{display:none}.sv-character-direction .sv-character-preferences [data-character-preferences-content]{display:block!important}.sv-character-direction .sv-character-preferences{padding:0;border:0;background:transparent}.sv-character-direction .sv-character-preferences-grid{margin-bottom:14px}.sv-character-casting{padding:0;border:0;border-radius:0;background:transparent;box-shadow:none}.sv-character-casting[hidden]{display:none!important}.sv-character-casting-intro{margin-top:4px}.sv-character-section-title .sv-character-stage-state{display:inline-block;margin-top:6px}.sv-character-section-title .sv-character-stage-state.complete{margin-top:6px}
    .sv-character-stage-label{display:flex;align-items:center;gap:11px;margin:18px 0 10px;padding:0 1px}.sv-character-stage-number{display:grid;place-items:center;width:30px;height:30px;flex:none;border-radius:9px;background:linear-gradient(135deg,#35317b,#171d3a);border:1px solid #8177f755;color:#c9c6ff;font-size:10px;font-weight:800}.sv-character-stage-label>div{min-width:0;flex:1}.sv-character-stage-label strong{display:block;font-size:13px;color:#edf0ff;letter-spacing:-.02em}.sv-character-stage-label small{display:block;margin-top:3px;font-size:9px;color:#8492ae}.sv-character-stage-state{font-size:9px;color:#a5a6ff;border:1px solid #7770d633;background:#28254b;padding:5px 8px;border-radius:999px}.sv-character-stage-state.complete{color:#78e2cf;border-color:#2e8b7a55;background:#10332f}.sv-character-direction,.sv-character-casting{padding:16px;border:1px solid #7770d633;border-radius:14px;background:radial-gradient(ellipse at 100% 0%,#29245455,transparent 45%),linear-gradient(145deg,#11182b,#0a101d 75%);box-shadow:inset 0 1px #ffffff08}.sv-character-direction-heading,.sv-character-casting-intro{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:17px}.sv-character-direction-heading h3,.sv-character-casting-intro h3{margin:5px 0 7px;font-size:18px;line-height:1.3;letter-spacing:-.035em;color:#f2f3ff}.sv-character-direction-heading p,.sv-character-casting-intro p{max-width:650px;margin:0;color:#9ba9c2;font-size:10px;line-height:1.65}.sv-character-kicker{font-size:8px;letter-spacing:.16em;font-weight:800;color:#aaa7ff}.sv-character-orbit{display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:14px;border:1px solid #8b83ff40;background:radial-gradient(circle,#6259ba55,#24214633);color:#c6c2ff;font-size:22px}.sv-character-direction-foot{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:13px 0 14px;padding-top:12px;border-top:1px solid #ffffff10;color:#8191aa;font-size:9px;line-height:1.5}.sv-character-direction-foot b{color:#c9c8ff}.sv-character-direction .sv-character-actions{justify-content:flex-end}.sv-character-casting[hidden]{display:none!important}.sv-character-casting-intro{margin-bottom:10px}.sv-character-casting .sv-character-candidates{margin:12px 0}.sv-character-casting .sv-character-option{padding:7px;border-radius:12px;background:linear-gradient(180deg,#111a2c,#080e18);transition:border-color .16s,transform .16s,box-shadow .16s}.sv-character-casting .sv-character-option:hover{transform:translateY(-2px);border-color:#7d78e977}.sv-character-casting .sv-character-option img{aspect-ratio:4/5;background:radial-gradient(ellipse at 50% 20%,#273459,#0a101c 72%);border-radius:8px}.sv-character-casting .sv-character-option span{font-size:10px;font-weight:650;padding:10px 5px 5px}.sv-character-casting .sv-character-option[aria-pressed="true"]{border-color:#938bff;box-shadow:0 0 0 2px #7168e844,0 12px 30px #0004}.sv-character-casting .sv-character-actions{margin-top:14px;justify-content:space-between}.sv-character-casting .sv-character-actions .sv-btn.primary{margin-left:auto}.sv-character-stage-label--casting{margin-top:23px}.sv-character-direction textarea{min-height:130px!important}.sv-character-direction [data-character-notes]{min-height:78px!important}@media(max-width:560px){.sv-character-direction,.sv-character-casting{padding:12px}.sv-character-direction-heading h3,.sv-character-casting-intro h3{font-size:16px}.sv-character-direction-foot{display:grid}.sv-character-casting .sv-character-candidates{grid-template-columns:1fr}.sv-character-casting .sv-character-option img{aspect-ratio:4/3}}
    .sv-character-candidates{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px}.sv-character-option{position:relative;min-width:0;border:1px solid #ffffff1a;border-radius:10px;padding:6px;background:#080e18;cursor:pointer;text-align:left;color:#dbeafe}.sv-character-option[aria-pressed="true"]{border-color:#8b83ff;box-shadow:0 0 0 2px #635bdf44}.sv-character-option img{display:block;width:100%;aspect-ratio:3/4;object-fit:contain;background:#111827;border-radius:6px}.sv-character-option span{display:block;padding:8px 3px 4px;font-size:10px}.sv-character-option[aria-pressed="true"] span{color:#c7d2fe}.sv-character-option .sv-character-check{position:absolute;top:11px;right:11px;display:grid;place-items:center;width:23px;height:23px;border-radius:50%;background:#5146c9;color:white;padding:0;font-weight:800}.sv-character-candidates:empty{display:none}@media(max-width:560px){.sv-character-candidates{grid-template-columns:1fr}.sv-character-option img{aspect-ratio:4/3}}

    /* Panel 3C scene artwork studio, aligned with Panel 1B canvas */
    .sv-artwork-studio-layout{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(280px,.9fr);gap:12px;margin:14px 0}.sv-artwork-main-preview{display:flex;flex-direction:column;min-width:0;min-height:390px;border:1px solid #ffffff18;border-radius:14px;overflow:hidden;background:radial-gradient(ellipse at 68% 18%,#39306a 0,transparent 40%),radial-gradient(ellipse at 15% 85%,#12304a 0,transparent 48%),#080e18}.sv-artwork-preview-top,.sv-artwork-preview-bottom{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 14px;font-size:10px;color:#c7d2fe}.sv-artwork-preview-top span:first-child{font-weight:800;letter-spacing:.13em}.sv-artwork-preview-bottom{margin-top:auto;border-top:1px solid #ffffff10;color:#9eabc3}.sv-artwork-preview-canvas{position:relative;display:flex;align-items:center;justify-content:center;flex:1;min-height:280px;padding:24px;overflow:hidden}.sv-artwork-preview-canvas>img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#080e18}.sv-artwork-placeholder-mark{display:grid;place-items:center;width:76px;height:76px;border:1px solid #a5b4fc66;border-radius:24px;background:#5365a12b;color:#dbeafe;font-size:38px;flex:0 0 auto}.sv-artwork-placeholder-copy{position:absolute;left:20%;right:8%;bottom:20%;max-width:430px;color:#dbeafe}.sv-artwork-placeholder-copy small,.sv-artwork-brief-row small{display:block;color:#a5b4fc;font-size:10px;font-weight:800;letter-spacing:.15em;text-transform:uppercase;margin-bottom:8px}.sv-artwork-placeholder-copy p{font-size:13px;line-height:1.65;margin:0;color:#d7e1f1}.sv-artwork-scene-side{display:flex;flex-direction:column;gap:12px;min-width:0;align-self:start}.sv-artwork-scene-side .sv-canvas-rail{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;min-height:90px;width:100%}.sv-artwork-scene-side .sv-environment-selected-brief{display:block;min-height:180px;padding:14px;border:1px solid #ffffff12;border-radius:12px;background:#0b1220;overflow-wrap:anywhere}.sv-artwork-scene-side .sv-artwork-brief-row p{white-space:pre-wrap}.sv-artwork-scene-side .sv-canvas-thumb{position:relative;min-width:0;min-height:90px;display:flex;align-items:center;justify-content:center;border-radius:10px;background:radial-gradient(ellipse at 50% 25%,#303c65,#111a2b 70%);border:1px solid #ffffff1b;color:#dbeafe;overflow:hidden}.sv-artwork-scene-side .sv-canvas-thumb:nth-child(3n){background:radial-gradient(ellipse at 50% 25%,#244a5a,#111a2b 70%)}.sv-artwork-scene-side .sv-canvas-thumb.active{border-color:#8b83ff;box-shadow:0 0 0 2px #635bdf55}.sv-artwork-scene-side .sv-canvas-thumb b{position:absolute;left:7px;top:7px;display:grid;place-items:center;width:25px;height:25px;border-radius:7px;background:#151f35;font-size:10px}.sv-artwork-scene-side .sv-canvas-thumb.active b{background:#7065ff;color:#fff}.sv-artwork-scene-side .sv-canvas-thumb i{width:20px;height:20px;border-radius:50%;background:#7185b8aa;box-shadow:0 0 0 8px #7185b81a}.sv-artwork-thumb-state{position:absolute;bottom:5px;left:4px;right:4px;text-align:center;font-size:8px;color:#aebbd0;white-space:nowrap}.sv-environment-selected-brief{border:1px solid #ffffff13;border-radius:12px;background:#0b1220;padding:14px;min-width:0}.sv-environment-selected-brief .sv-canvas-detail-head{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}.sv-environment-selected-brief .sv-canvas-detail-head small{font-size:9px;letter-spacing:.14em;color:#a5b4fc;font-weight:800}.sv-environment-selected-brief .sv-canvas-detail-head h4{font-size:15px;margin:6px 0;color:#e0e7ff}.sv-environment-selected-brief .sv-canvas-detail-head span{font-size:10px;color:#c7d2fe;white-space:nowrap}.sv-environment-selected-brief .sv-canvas-purpose{font-size:12px;line-height:1.6;color:#cbd5e1;margin:5px 0 12px}.sv-artwork-brief-row{border-top:1px solid #ffffff10;padding-top:10px;margin-top:10px}.sv-artwork-brief-row p{font-size:11px;line-height:1.6;margin:0;color:#cbd5e1}.sv-panel3c-control-frame{min-width:0;padding:14px 16px;border:1px solid #293750;border-radius:12px;background:#0b1220;margin:12px 0}.sv-panel3c-refine-frame .sv-field>span{font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#a9b8d2}.sv-panel3c-refine-frame textarea{min-height:82px}.sv-panel3c-versions-frame{padding:14px 16px}.sv-panel3c-versions-frame .sv-environment-version-heading{margin:0 0 10px}.sv-panel3c-versions-frame .sv-workflow-actions{margin-top:12px}.sv-environment-version-heading{display:flex;flex-direction:column;gap:4px;margin:14px 0 8px}.sv-environment-version-heading strong{font-size:13px;color:#e0e7ff}.sv-environment-version-heading small{font-size:10px;color:#94a3b8}.sv-environment-artwork-grid .sv-environment-card{grid-template-columns:minmax(0,180px) minmax(0,1fr)!important;background:#0b1220!important}.sv-environment-artwork-grid .sv-environment-card img{max-height:190px!important}
    @media(max-width:760px){.sv-artwork-studio-layout{grid-template-columns:1fr}.sv-artwork-main-preview{min-height:320px}.sv-artwork-scene-side .sv-canvas-rail{grid-template-columns:repeat(3,minmax(0,1fr))}.sv-artwork-placeholder-copy{left:10%;right:7%;bottom:12%}.sv-environment-artwork-grid .sv-environment-card{grid-template-columns:1fr!important}}
    
    .sv-beat-approval-row{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-top:14px;padding-top:14px;border-top:1px solid #ffffff12}.sv-beat-approval-row p{margin:0;color:#9aaac0;font-size:11px;line-height:1.5;flex:1;min-width:220px}.sv-beat-heading-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:flex-end}.sv-beat-empty{grid-column:1/-1;padding:18px;border:1px dashed #ffffff22;border-radius:10px;color:#91a4b8;font-size:11px;line-height:1.6}.sv-beat-transition{padding-top:8px;border-top:1px solid #ffffff12}.sv-beat-transition b{font-size:9px;letter-spacing:.08em;color:#a5b4fc}@media(max-width:700px){.sv-beat-heading-actions{justify-content:flex-start}}
    /* Video workspace accent theme: indigo */
    .sv-discovery-result{text-align:left!important}.sv-discovery-result *{text-align:left}.sv-concept-kicker{font-size:9px;font-weight:800;letter-spacing:.15em;color:#a5a6ff;margin-bottom:8px}.sv-concept-kicker span{opacity:.5}.sv-discovery-result h3{font-size:20px;line-height:1.3;margin:5px 0 7px;color:#f2f5ff}.sv-discovery-result h4{font-size:12px;margin:0;color:#e0e7ff}.sv-discovery-result p,.sv-discovery-result li{font-size:11px;line-height:1.55;color:#aebbd0}.sv-concept-logline{font-size:13px!important;line-height:1.6!important;color:#e0e7ff!important;max-width:850px;margin:0 0 15px!important}.sv-concept-icon{width:15px;height:15px;flex:0 0 15px;color:#a5b4fc}.sv-concept-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:14px 0 18px}.sv-concept-meta>div{display:flex;align-items:flex-start;gap:9px;padding:10px;border:1px solid #ffffff12;border-radius:8px;background:#0b1422;min-width:0}.sv-concept-meta span{font-size:10px;line-height:1.5;color:#d7e1f1}.sv-concept-direction{padding:14px;border:1px solid #ffffff12;border-radius:10px;background:#11172a;margin:0 0 17px}.sv-concept-section-title{display:flex;align-items:center;gap:8px;margin-bottom:9px}.sv-concept-section-title>span{margin-left:auto;font-size:9px;color:#a5b4fc}.sv-concept-direction>p{margin:0 0 10px}.sv-concept-tags{display:flex;gap:6px;flex-wrap:wrap}.sv-concept-tags span{font-size:9px;color:#c7d2fe;border:1px solid #6366f144;background:#27254a;padding:4px 7px;border-radius:5px}.sv-concept-story{margin-top:2px}.sv-concept-scenes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.sv-concept-scene{padding:11px;border:1px solid #ffffff12;background:#0a1321;border-radius:9px;min-width:0}.sv-concept-scene-head{display:flex;justify-content:space-between;gap:8px;align-items:center}.sv-concept-scene-title{display:flex;align-items:center;gap:7px;min-width:0}.sv-concept-scene-title strong{font-size:11px;line-height:1.4;color:#e2e8f0}.sv-concept-scene-number{font-size:9px;color:#a5b4fc;font-variant-numeric:tabular-nums}.sv-concept-duration{display:flex;align-items:center;gap:4px;white-space:nowrap;color:#a5b4fc;font-size:9px}.sv-concept-duration .sv-concept-icon{width:12px;height:12px;flex-basis:12px}.sv-concept-purpose{margin:8px 0!important;color:#d7e1f1!important}.sv-concept-detail{display:flex;align-items:flex-start;gap:8px;margin-top:8px;padding-top:8px;border-top:1px solid #ffffff0c}.sv-concept-detail .sv-concept-icon{margin-top:1px}.sv-concept-detail p{margin:0!important;flex:1}.sv-concept-narration{background:#12192a;border-radius:6px;padding:8px;margin-top:9px}.sv-concept-bottom{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}.sv-concept-bottom>div{padding:10px;border:1px solid #ffffff12;border-radius:8px}.sv-concept-bottom small{font-size:8px;letter-spacing:.1em;color:#8795bd}.sv-concept-bottom p{margin:5px 0 0!important;color:#d7e1f1!important}.sv-concept-more{margin-top:12px;border-top:1px solid #ffffff12;padding-top:10px}.sv-concept-more summary{display:flex;align-items:center;gap:8px;cursor:pointer;color:#aebbd0;font-size:10px;list-style:none}.sv-concept-more summary::-webkit-details-marker{display:none}.sv-concept-more>div{padding:8px 0}.sv-concept-more strong{font-size:10px;color:#d7e1f1}.sv-concept-more ul{margin:5px 0 10px;padding-left:17px}.sv-concept-more li{margin:3px 0}.sv-discovery-result .sv-draft-note{padding:8px 10px;border-radius:7px;background:#241f12;border:1px solid #8a6d2d55;color:#e9d5a2;font-size:9px;line-height:1.5;margin-top:12px}.sv-discovery-result-actions{display:flex;flex-direction:column;align-items:stretch;gap:12px}.sv-discovery-result-actions [data-discovery-result-note]{display:block;flex:none;text-align:right;width:100%}.sv-discovery-action-buttons{display:flex;justify-content:flex-end;align-items:center;gap:8px;flex-wrap:wrap;width:100%}.sv-discovery-action-buttons>.sv-btn{flex:none}.sv-discovery-result h3{font-size:20px!important;line-height:1.3!important;margin:5px 0 7px!important}.sv-discovery-result .sv-concept-logline{font-size:13px!important;line-height:1.6!important;margin:0 0 15px!important}.sv-discovery-result .sv-concept-direction>p{margin:0 0 10px!important}.sv-discovery-result .sv-concept-bottom p{margin:5px 0 0!important}
/* Option C Creative Canvas */
.sv-discovery-result.sv-creative-canvas{padding:15px!important}.sv-canvas-top{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap}.sv-canvas-title{min-width:0;flex:1}.sv-canvas-title h3{margin:2px 0 4px!important;font-size:22px!important}.sv-canvas-title .sv-concept-logline{font-size:11px!important;line-height:1.5!important;margin:0!important;color:#b8c5dc!important}.sv-canvas-meta{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.sv-canvas-meta span{display:inline-flex;align-items:center;gap:5px;padding:7px 9px;border:1px solid #ffffff12;background:#0b1422;border-radius:8px;color:#cbd5e1;font-size:9px;white-space:nowrap}.sv-canvas-meta .sv-concept-icon{width:13px;height:13px;flex-basis:13px}.sv-canvas-top{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:12px}.sv-canvas-title{width:100%;max-width:none;flex:none}.sv-canvas-title h3{max-width:none;overflow-wrap:normal;word-break:normal}.sv-canvas-title .sv-concept-logline{max-width:none;width:100%;overflow-wrap:normal}.sv-canvas-meta{width:100%;justify-content:flex-start;align-items:center}.sv-canvas-style{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:12px 0 14px}.sv-canvas-style p{margin:0!important;flex:1;min-width:220px;font-size:10px!important;line-height:1.5!important;color:#aebbd0!important}.sv-canvas-style span{font-size:9px;color:#d5d6ff;background:#242454;border:1px solid #6366f144;border-radius:6px;padding:5px 8px}.sv-canvas-layout{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(260px,.9fr);gap:12px;align-items:stretch}.sv-canvas-preview{position:relative;min-width:0;min-height:310px;overflow:hidden;border:1px solid #34375f;border-radius:12px;background:radial-gradient(ellipse at 72% 22%,#3c3478 0%,transparent 38%),radial-gradient(ellipse at 20% 85%,#173d5d 0%,transparent 42%),linear-gradient(135deg,#11182c,#080d18 65%);display:flex;flex-direction:column;justify-content:space-between;padding:15px}.sv-canvas-preview:before{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 15%,#a5b4fc0b 48%,transparent 70%);pointer-events:none}.sv-canvas-preview-top,.sv-canvas-preview-bottom{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:8px}.sv-canvas-preview-top span,.sv-canvas-preview-bottom span{font-size:9px;color:#c7d2fe;background:#070d18a8;border:1px solid #ffffff18;padding:6px 8px;border-radius:6px}.sv-canvas-preview-art{position:relative;z-index:1;display:grid;place-items:center;flex:1;min-height:180px;text-align:center;padding:18px}.sv-canvas-orbit{position:absolute;width:min(42%,210px);aspect-ratio:1;border:1px solid #a5b4fc44;border-radius:50%;box-shadow:0 0 60px #6366f122,inset 0 0 35px #6366f111}.sv-canvas-orbit:before,.sv-canvas-orbit:after{content:"";position:absolute;border:1px solid #7dd3fc35;border-radius:50%;inset:14% -14%;transform:rotate(-32deg)}.sv-canvas-orbit:after{inset:28% -27%;transform:rotate(34deg)}.sv-canvas-art-symbol{position:relative;display:grid;place-items:center;width:76px;height:76px;border-radius:22px;background:linear-gradient(145deg,#818cf833,#38bdf822);border:1px solid #a5b4fc77;color:#dbeafe;font-size:36px;box-shadow:0 0 55px #6366f133}.sv-canvas-art-copy{position:relative;max-width:310px;margin-top:16px;color:#e5e7eb;font-size:11px;line-height:1.55}.sv-canvas-art-copy small{display:block;color:#a5b4fc;font-size:8px;letter-spacing:.16em;text-transform:uppercase;margin-bottom:6px}.sv-canvas-side{display:grid;grid-template-rows:auto 1fr;gap:10px;min-width:0}.sv-canvas-rail{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}.sv-canvas-thumb{position:relative;min-width:0;overflow:hidden;padding:0;border:1px solid #ffffff18;border-radius:8px;background:linear-gradient(145deg,#243354,#10182a 65%,#080d18);cursor:pointer;aspect-ratio:1.08}.sv-canvas-thumb:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 70% 25%,#a5b4fc33,transparent 48%),linear-gradient(135deg,transparent,#38bdf811)}.sv-canvas-thumb:nth-child(2n){background:linear-gradient(145deg,#392d5e,#10182a 70%,#080d18)}.sv-canvas-thumb:nth-child(3n){background:linear-gradient(145deg,#17475a,#10182a 70%,#080d18)}.sv-canvas-thumb.active{border-color:#8b83ff;box-shadow:0 0 0 2px #6366f155,0 0 18px #6366f133}.sv-canvas-thumb b{position:absolute;left:5px;top:5px;display:grid;place-items:center;width:20px;height:20px;border-radius:6px;background:#11172dcc;color:#c7d2fe;font-size:9px}.sv-canvas-thumb.active b{background:#7167f8;color:white}.sv-canvas-thumb i{position:absolute;left:50%;top:54%;width:28px;height:28px;border:1px solid #c7d2fe55;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 16px #818cf822}.sv-canvas-thumb i:after{content:"";position:absolute;inset:6px;border-radius:50%;background:#a5b4fc44}.sv-canvas-detail{min-width:0;padding:13px;border:1px solid #ffffff14;border-radius:10px;background:#0a1220}.sv-canvas-detail-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:8px}.sv-canvas-detail-head small{display:block;color:#a5b4fc;font-size:8px;letter-spacing:.12em;margin-bottom:4px}.sv-canvas-detail-head h4{font-size:14px!important;margin:0!important;color:#edf2ff}.sv-canvas-detail-head>span{font-size:9px;color:#a5b4fc;white-space:nowrap}.sv-canvas-purpose{font-size:10px!important;line-height:1.5!important;margin:0 0 10px!important;color:#cbd5e1!important}.sv-canvas-detail-row{display:flex;align-items:flex-start;gap:8px;padding:8px 0;border-top:1px solid #ffffff0d}.sv-canvas-detail-row .sv-concept-icon{width:14px;height:14px;flex-basis:14px;margin-top:1px}.sv-canvas-detail-row p{font-size:10px!important;line-height:1.5!important;margin:0!important;color:#aebbd0!important;flex:1}.sv-canvas-detail-row.voice{margin-top:4px;padding:9px;border:1px solid #ffffff0b;background:#12192a;border-radius:7px}
.sv-canvas-production-panel{display:grid;grid-template-columns:58px minmax(0,1fr);gap:14px;align-items:stretch;margin-top:10px;padding:13px;border:1px solid #ffffff0d;background:linear-gradient(145deg,#121a2b,#0b1220);border-radius:10px}
.sv-canvas-production-icon{display:flex;align-items:center;justify-content:center;border-right:1px solid #38415b;padding-right:13px;color:#928cff}
.sv-canvas-production-icon .sv-concept-icon{width:38px;height:38px;flex-basis:38px;stroke-width:1.5}
.sv-canvas-production-copy{display:grid;gap:13px;align-content:center;min-width:0}
.sv-canvas-production-copy section{min-width:0}
.sv-canvas-production-copy small{display:block;font-size:9px;letter-spacing:.1em;font-weight:700;color:#a5a5ff;margin-bottom:5px}
.sv-canvas-production-copy p{font-size:11px!important;line-height:1.55!important;color:#d0d8e8!important;margin:0!important;overflow-wrap:anywhere}
.sv-canvas-narration-empty{color:#8794aa!important;font-style:italic}
@media(max-width:600px){.sv-canvas-production-panel{grid-template-columns:38px minmax(0,1fr);gap:10px;padding:10px}.sv-canvas-production-icon{padding-right:8px}.sv-canvas-production-icon .sv-concept-icon{width:27px;height:27px;flex-basis:27px}}
.sv-canvas-footer{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:12px;padding-top:11px;border-top:1px solid #ffffff12}.sv-canvas-takeaway{font-size:10px!important;line-height:1.5!important;color:#cbd5e1!important;margin:0!important;flex:1;min-width:180px}.sv-canvas-takeaway strong{color:#a5b4fc;margin-right:6px}.sv-canvas-cta{font-size:10px!important;color:#c7d2fe!important;margin:0!important}.sv-canvas-more{margin-top:10px}
.sv-work-section{border-top:1px solid #273449;margin-top:2px}.sv-work-section[data-work-section="discover"]{border-top:0;margin-top:0}.sv-work-section>summary{list-style:none;display:flex;align-items:center;gap:11px;padding:14px 3px;cursor:pointer;user-select:none}.sv-work-section>summary::-webkit-details-marker{display:none}.sv-work-index{display:grid;place-items:center;flex:0 0 28px;width:28px;height:28px;border:1px solid #3a4560;border-radius:8px;color:#b7b5ff;background:#151a2c;font-size:10px;font-weight:800}.sv-work-section>summary>span:nth-child(2){display:grid;gap:3px;flex:1;min-width:0}.sv-work-section>summary strong{font-size:12px;color:#e2e8f0;font-weight:700}.sv-work-section>summary small{font-size:10px;color:#8ea0b6;line-height:1.4}.sv-work-chevron{display:inline-flex;align-items:center;justify-content:center;flex:0 0 30px;width:30px;height:30px;box-sizing:border-box;border:1px solid #6259c9;border-radius:8px;background:#28245b;color:transparent;font-size:0;line-height:0;padding:0;margin:0;position:relative;transition:border-color .15s,background .15s,box-shadow .15s}.sv-work-chevron:before{content:'';display:block;width:6px;height:6px;border-right:1.5px solid #d5d2ff;border-bottom:1.5px solid #d5d2ff;transform:translateY(-1.5px) rotate(45deg);transition:transform .15s,border-color .15s}.sv-work-section>summary:hover .sv-work-chevron,.sv-work-section>summary:focus-visible .sv-work-chevron{border-color:#8b82ff;background:#373080;color:#fff}.sv-work-section>summary:hover .sv-work-chevron:before,.sv-work-section>summary:focus-visible .sv-work-chevron:before{border-color:#fff}.sv-work-section>summary:focus-visible{outline:none}.sv-work-section>summary:focus-visible .sv-work-chevron{box-shadow:0 0 0 2px #6259c955}.sv-work-section[open]>summary .sv-work-chevron:before{transform:translateY(1.5px) rotate(225deg)}.sv-work-section-content{padding:0 2px 15px}.sv-work-section-content>.sv-accordion-intro{margin-top:0}.sv-work-refine{margin-top:8px}.sv-work-refine>summary{justify-content:center;text-align:center;position:relative}.sv-work-refine>summary>.sv-work-index{position:absolute;left:3px}.sv-work-refine>summary>.sv-work-chevron{position:absolute;right:3px}.sv-work-refine>summary>span:nth-child(2){text-align:center}.sv-work-refine .sv-work-section-content{padding-bottom:0}.sv-work-refine .sv-refine-panel{margin-top:0;border:0;border-top:1px solid #273449;border-radius:0;padding:14px 0 4px;background:transparent}
.sv-refine-panel{margin-top:14px;padding:15px;border:1px solid #34375f;border-radius:11px;background:linear-gradient(145deg,#111a2b,#0a1220);display:grid;gap:9px}.sv-refine-heading{display:flex;align-items:center;gap:10px}.sv-refine-heading>div{display:grid;gap:3px}.sv-refine-heading strong{font-size:12px;color:#eef2ff}.sv-refine-heading small{font-size:10px;color:#aebbd0;line-height:1.5}.sv-refine-spark{display:grid;place-items:center;width:30px;height:30px;border:1px solid #7c73ff55;background:#262450;border-radius:9px;color:#c7c5ff;font-size:19px}.sv-refine-panel label{font-size:10px;color:#c7d2fe}.sv-refine-panel select,.sv-refine-panel textarea{box-sizing:border-box;width:100%;min-width:0;border:1px solid #29354a;border-radius:8px;background:#080f1c;color:#e2e8f0;padding:10px;font:inherit;font-size:11px;outline:none}.sv-refine-panel textarea{resize:vertical;line-height:1.55}.sv-refine-panel select:focus,.sv-refine-panel textarea:focus{border-color:#8178ff}.sv-refine-scene-wrap{display:grid;gap:6px}.sv-refine-actions{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.sv-refine-actions>span{font-size:9px;color:#93a4bc}.sv-refine-actions .sv-btn{padding:9px 12px;font-size:10px}.sv-refine-undo{justify-self:start;border:0;background:none;color:#b7b5ff;font-size:10px;padding:4px 0;cursor:pointer}.sv-refine-undo:hover{text-decoration:underline}
@media(max-width:900px){.sv-canvas-layout{grid-template-columns:1fr}.sv-canvas-preview{min-height:250px}.sv-canvas-side{grid-template-rows:auto auto}}@media(max-width:600px){.sv-discovery-result.sv-creative-canvas{padding:11px!important}.sv-canvas-meta{justify-content:flex-start}.sv-canvas-meta span{padding:6px}.sv-canvas-style p{min-width:100%}.sv-canvas-preview{min-height:220px;padding:10px}.sv-canvas-rail{gap:4px}.sv-canvas-thumb b{left:3px;top:3px;width:17px;height:17px}.sv-canvas-detail{padding:10px}}
@media(max-width:700px){.sv-concept-scenes{grid-template-columns:1fr}.sv-concept-meta{grid-template-columns:1fr 1fr}.sv-concept-bottom{grid-template-columns:1fr}.sv-discovery-result{padding:13px}}.sv-environment-concept-card{width:100%;box-sizing:border-box;margin:0 0 14px;text-align:left}.sv-environment-concept-card .sv-canvas-title,.sv-environment-concept-card .sv-canvas-title h3,.sv-environment-concept-card .sv-concept-kicker,.sv-environment-concept-card .sv-concept-logline,.sv-environment-concept-card .sv-canvas-style,.sv-environment-concept-card .sv-canvas-style p{text-align:left}.sv-environment-concept-card .sv-canvas-layout{align-items:stretch}.sv-environment-concept-card .sv-canvas-meta{justify-content:flex-start}.sv-environment-concept-card .sv-canvas-footer,.sv-environment-concept-card .sv-canvas-more,.sv-environment-concept-card .sv-draft-note{text-align:left}.sv-discovery-result h3{font-size:19px;margin:6px 0 8px;color:#f2f5ff}.sv-discovery-result h4{font-size:11px;margin:17px 0 7px;color:#c7d2fe}.sv-discovery-result p,.sv-discovery-result li{font-size:11px;line-height:1.65;color:#aebbd0}.sv-concept-logline{font-size:13px!important;color:#e0e7ff!important}.sv-concept-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:14px 0}.sv-concept-grid>div{padding:10px;border:1px solid #ffffff12;border-radius:8px;background:#0b1422;min-width:0}.sv-concept-grid small{display:block;color:#8795bd;font-size:8px;letter-spacing:.1em;margin-bottom:5px}.sv-concept-grid strong{font-size:10px;line-height:1.5;overflow-wrap:anywhere}.sv-concept-scenes{display:grid;gap:8px}.sv-concept-scene{padding:11px;border:1px solid #ffffff12;background:#0a1321;border-radius:9px}.sv-concept-scene-head{display:flex;justify-content:space-between;gap:8px;align-items:start}.sv-concept-scene-head strong{font-size:11px}.sv-concept-scene-head span{white-space:nowrap;color:#a5b4fc;font-size:9px}.sv-concept-scene p{margin:7px 0 0}.sv-concept-scene b{color:#d9e2f4}.
    .sv-video{--sv-accent:#6366F1;--sv-accent-bright:#818CF8;--sv-accent-soft:#242454;--sv-accent-border:#5558D9}
    .sv-eyebrow{color:#818CF8}
    .sv-btn:hover{border-color:#6366F188;color:#fff}
    .sv-btn.primary{border-color:#5558D9;background:linear-gradient(110deg,#4F46E5,#6366F1);color:#fff}
    .sv-mode button.active{background:#242454;color:#D5D6FF;box-shadow:inset 0 0 0 1px #818CF866}
    .sv-step.active b,.sv-step.done b{background:#6366F1;color:#fff}
    .sv-scene.selected{border-color:#818CF899;box-shadow:inset 0 0 0 1px #6366F124}
    .sv-thumb{background:radial-gradient(ellipse at 65% 15%,#34366f,#1b1d42 45%,#070d18 80%);color:#A5B4FC}
    .sv-number{background:#5558D9;color:#fff}
    .sv-mini-assets button:hover{color:#fff;border-color:#818CF866}
    .sv-add{border-color:#6366F188;color:#A5B4FC}
    .sv-add:hover{background:#171936}
    .sv-tabs button.active{color:#C7D2FE;border-bottom-color:#818CF8;background:#14152c}
    .sv-field input:focus,.sv-field textarea:focus,.sv-field select:focus{border-color:#818CF888;box-shadow:0 0 0 2px #6366F112}
    .sv-asset-icon{background:#242454;color:#A5B4FC}
    .sv-preview-stage{background:radial-gradient(ellipse at 50% 15%,#34366f,#17192d 55%,#050a12)}
    .sv-brand-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding-top:18px}
    .sv-brand-upload{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:7px;padding:16px;border:1px dashed #6366F188;border-radius:10px;background:#0a1220;color:#e5edf8;cursor:pointer;min-height:190px}
    .sv-brand-upload:hover{background:#14152c;border-color:#818CF8}
    .sv-brand-upload input[type=file]{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;overflow:hidden}
    .sv-brand-upload-icon{display:grid;place-items:center;width:28px;height:28px;border-radius:7px;background:#242454;color:#A5B4FC;font-size:18px}
    .sv-brand-upload strong{font-size:12px}.sv-brand-upload small,.sv-brand-file{font-size:10px;color:#8294aa;overflow-wrap:anywhere}
    .sv-brand-thumb{width:100%;height:94px;display:grid;place-items:center;overflow:hidden;border:1px solid #ffffff12;border-radius:8px;background-color:#080e18;background-image:linear-gradient(45deg,#ffffff08 25%,transparent 25%),linear-gradient(-45deg,#ffffff08 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#ffffff08 75%),linear-gradient(-45deg,transparent 75%,#ffffff08 75%);background-size:16px 16px;background-position:0 0,0 8px,8px -8px,-8px 0}
    .sv-brand-thumb img{display:block;width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain;object-position:center center;padding:8px;box-sizing:border-box;min-width:0;min-height:0}.sv-brand-thumb img[hidden]{display:none!important}
    .sv-brand-thumb-placeholder{font-size:22px;color:#8d8ce8}.sv-brand-thumb-remove{position:absolute;top:6px;right:6px;z-index:2;display:grid;place-items:center;width:28px;height:28px;padding:0;border:1px solid #71313b;border-radius:8px;background:#261418;color:#ff9aa5;cursor:pointer}.sv-brand-thumb-remove:hover{background:#401c24;border-color:#a84858}.sv-brand-thumb-remove[hidden]{display:none!important}.sv-brand-thumb-remove svg{width:14px;height:14px;pointer-events:none}
    .sv-brand-thumb.has-image .sv-brand-thumb-placeholder{display:none}
    .sv-brand-upload .sv-brand-file{margin-top:auto}
    .sv-brand-preview{display:flex;align-items:center;gap:12px;padding:12px;margin-top:14px;border:1px solid #ffffff12;border-radius:9px;background:#080e18}
    .sv-brand-preview[hidden]{display:none!important}.sv-brand-preview img{max-width:180px;max-height:76px;object-fit:contain}.sv-brand-preview span{font-size:10px;color:#8294aa}
    .sv-brand-grid input[type=color]{height:40px;padding:4px;cursor:pointer}
    @media(max-width:700px){.sv-brand-grid{grid-template-columns:1fr}}
    .sv-accordion-head{width:100%;display:flex;align-items:center;gap:12px;padding:17px 22px;border:0;background:transparent;color:#e5edf8;text-align:left;cursor:pointer}
    .sv-accordion-head:hover{background:#ffffff04}
    .sv-accordion-number{width:34px;height:34px;display:grid;place-items:center;flex:none;border-radius:9px;background:#242454;color:#A5B4FC;font-size:11px;font-weight:800}
    .sv-accordion-title{display:grid;gap:4px;flex:1;min-width:0}
    .sv-accordion-title strong{font-size:14px;font-weight:700}
    .sv-accordion-title small{font-size:11px;color:#8294aa;font-weight:400}
    .sv-accordion-state{font-size:10px;color:#91a4b8;padding:5px 8px;border:1px solid #ffffff12;border-radius:7px;background:#0a1422;white-space:nowrap}
    .sv-accordion-state.complete{color:#67e8c5;border-color:#22665b;background:#102822}
    .sv-accordion-chevron{display:inline-flex;align-items:center;justify-content:center;min-width:70px;padding:6px 0;box-sizing:border-box;font-size:0;line-height:1;color:#a5b4fc;text-align:right;white-space:nowrap}.sv-accordion-head[aria-expanded="true"] .sv-accordion-chevron:after{content:"Collapse ↑";font-size:11px;font-weight:600;letter-spacing:.01em}.sv-accordion-head[aria-expanded="false"] .sv-accordion-chevron:after{content:"Expand ↓";font-size:11px;font-weight:600;letter-spacing:.01em}.sv-accordion-head:hover .sv-accordion-chevron:after{color:#c7c5ff}.sv-accordion-head:focus-visible .sv-accordion-chevron{outline:1px solid #6259c9;outline-offset:3px;border-radius:4px}
    .sv-accordion-body{padding:0 22px 20px;border-top:1px solid #ffffff0c}
    .sv-accordion-body[data-accordion-body="branding"]{padding-top:16px}
    /* Consistent compact label/control rows across all setup panels */
    .sv-setup-grid .sv-field,.sv-brand-grid .sv-field{grid-template-columns:155px minmax(0,1fr);align-items:start;column-gap:12px}
    .sv-setup-grid .sv-field>span,.sv-brand-grid .sv-field>span,.sv-setup-grid .sv-field>label,.sv-brand-grid .sv-field>label{grid-column:1;grid-row:1;text-align:right;align-self:center;padding-top:10px}
    .sv-setup-grid .sv-field>input,.sv-setup-grid .sv-field>textarea,.sv-setup-grid .sv-field>select,.sv-brand-grid .sv-field>input,.sv-brand-grid .sv-field>textarea,.sv-brand-grid .sv-field>select{grid-column:2;grid-row:1}
    .sv-setup-grid .sv-field-wide,.sv-brand-grid .sv-field-wide{grid-column:1/-1}
    .sv-brand-grid .sv-field-wide .sv-accordion-intro{grid-column:2}
    @media(max-width:700px){
      .sv-setup-grid .sv-field,.sv-brand-grid .sv-field{grid-template-columns:112px minmax(0,1fr);column-gap:9px}
      .sv-setup-grid .sv-field>span,.sv-brand-grid .sv-field>span,.sv-setup-grid .sv-field>label,.sv-brand-grid .sv-field>label{font-size:9px;letter-spacing:.04em}
    }

    .sv-discovery .sv-accordion-intro{margin:28px 0 30px;line-height:1.8}.sv-discovery .sv-accordion-intro sup{font-size:.65em;vertical-align:super;letter-spacing:0}
    .sv-discovery-mode small{font-weight:400;letter-spacing:normal}
    .sv-discovery-modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:8px 0 4px}
    .sv-discovery-mode{display:grid;grid-template-columns:32px minmax(0,1fr);column-gap:10px;align-items:start;text-align:left;padding:15px;border:1px solid #ffffff16;border-radius:12px;background:#0a1220;color:#e5edf8;cursor:pointer}
    .sv-discovery-mode.active{border-color:#818CF8;background:linear-gradient(135deg,#171936,#0b1220);box-shadow:inset 0 0 0 1px #6366F122}
    .sv-discovery-mode-icon{grid-row:1/3;display:grid;place-items:center;width:30px;height:30px;border-radius:8px;background:#242454;color:#C7D2FE;font-size:17px}
    .sv-discovery-mode strong{font-size:12px;line-height:1.5}.sv-discovery-mode small{font-size:10px;color:#8294aa;line-height:1.6;margin-top:4px}
    .sv-discovery-fields{margin-top:10px}
    .sv-discovery-upload{position:relative;grid-column:1/-1;display:grid;min-width:0;width:100%;box-sizing:border-box;gap:9px;border:1px dashed #6366F188;border-radius:9px;padding:13px;background:#0a1220;color:#A5B4FC;cursor:pointer;font-size:11px;font-weight:400;letter-spacing:normal;line-height:1.5}.sv-discovery-upload span{font-weight:400;letter-spacing:normal;overflow-wrap:anywhere}.sv-discovery-upload .sv-upload-button{display:inline-flex;align-items:center;justify-content:center;justify-self:start;padding:9px 14px;border:1px solid #7774ff;border-radius:8px;background:linear-gradient(135deg,#5148e5,#655cf6);color:#fff;font-size:11px;font-weight:600;letter-spacing:normal;line-height:1.2;box-shadow:0 3px 10px #5148e522}.sv-discovery-upload .sv-upload-button:hover{background:linear-gradient(135deg,#6259f2,#7770ff)}.sv-discovery-upload>span:not(.sv-upload-button),.sv-discovery-upload>small{justify-self:start;text-align:left;align-self:start;width:100%}.sv-discovery-upload{align-content:start;justify-items:start}.sv-discovery-upload input{position:absolute;inset:0;width:100%;height:100%;min-width:0;max-width:100%;box-sizing:border-box;opacity:0;cursor:pointer;z-index:2}.sv-discovery-fields .sv-field-wide{min-width:0}.sv-discovery-fields .sv-discovery-upload-field{grid-column:1/-1;display:block;width:100%;min-width:0}.sv-discovery-upload-field .sv-discovery-upload{display:grid;width:100%;grid-column:1;max-width:100%}.sv-discovery-upload-field>span{display:block;margin-bottom:8px;text-align:left;width:100%;justify-self:start}.sv-discovery-fields .sv-discovery-upload-field>span{grid-column:1/-1!important;justify-self:stretch!important;text-align:left!important;margin-left:0!important;margin-right:0!important;padding-left:0!important;width:100%!important;display:block!important;float:none!important}
    .sv-discovery-upload input{width:100%;font-size:10px;color:#91a4b8}
    .sv-discovery-upload small{color:#8294aa;overflow-wrap:anywhere;font-weight:400;letter-spacing:normal}
    .sv-discovery-help{margin-top:12px;padding:11px 13px;border-radius:9px;background:#0a1220;border:1px solid #ffffff0c;color:#91a4b8;font-size:10px;line-height:1.6}
    .sv-discovery-result{margin-top:16px;padding:16px;border:1px solid #6366F155;border-radius:12px;background:linear-gradient(145deg,#14152c,#080e18);color:#dbe7f6;font-size:12px;line-height:1.7}
    .sv-discovery-result h3{font-size:15px;margin:0 0 8px;color:#eef2ff}.sv-discovery-result p{margin:7px 0;color:#a9b8cc}.sv-discovery-result ul{margin:8px 0;padding-left:19px;color:#a9b8cc}.sv-discovery-result li{margin:4px 0}
    .sv-discovery-result .sv-draft-note{padding:9px 11px;border-radius:8px;background:#241f12;border:1px solid #8a6d2d55;color:#e9d5a2;font-size:10px;margin-top:12px}
    .sv-discovery-result-actions{justify-content:space-between}
    @media(max-width:700px){.sv-discovery-modes{grid-template-columns:1fr}.sv-discovery-upload{grid-column:1}.sv-discovery-result{padding:13px}}
    .sv-accordion-body[hidden]{display:none!important}
    .sv-setup-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding-top:18px}
    .sv-field-wide{grid-column:1/-1}
    .sv-field>span{font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#8196ad}
    .sv-accordion-intro{color:#91a4b8;font-size:12px;line-height:1.7;margin:18px 0}
    .sv-accordion-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;flex-wrap:wrap}
    [data-accordion="environment"]{width:100%!important;max-width:none!important;min-width:0!important;grid-column:1/-1!important;margin:16px 0 0!important;justify-self:stretch!important;align-self:stretch!important}
    [data-accordion="environment"]>.sv-accordion-body{width:100%;max-width:none;min-width:0;padding:18px 24px 24px!important;box-sizing:border-box}
    [data-accordion="environment"] .sv-character-work-section{width:100%;max-width:none;min-width:0;margin:0!important}
    [data-accordion="environment"] .sv-character-work-section>.sv-work-section-content{width:100%;max-width:none;min-width:0}
    [data-accordion="environment"] .sv-environment-concept-card,[data-accordion="environment"] .sv-panel3c-control-frame{width:100%;max-width:none;min-width:0;box-sizing:border-box}
    [data-accordion="environment"] .sv-accordion-foot{width:100%;padding-top:18px;margin-top:20px;border-top:1px solid #ffffff14}
    [data-accordion="environment"] .sv-accordion-intro{max-width:none;margin:0 0 18px}
    @media(max-width:700px){[data-accordion="environment"]>.sv-accordion-body{padding:14px!important}}

    .sv-setup-note{font-size:10px;color:#71859c}
    .sv-accordion-body>.sv-scenes{padding:14px 0!important}
    .sv-accordion-body>div[style]{padding-left:0!important;padding-right:0!important}
    @media(max-width:700px){.sv-accordion-head{padding:14px}.sv-accordion-body{padding:0 14px 15px}.sv-accordion-title strong{font-size:12px}.sv-accordion-title small{font-size:10px}.sv-accordion-state{display:none}.sv-setup-grid{grid-template-columns:1fr}.sv-field-wide{grid-column:auto}}
    /* Hide the right-side preview and settings panels for the simplified storyboard layout */
    .sv-main{grid-template-columns:minmax(0,1fr)!important}
    .sv-right{display:none!important}
    /* Compose-inspired spacious panel sizing */
    /* Match Compose's content alignment: start close to the sidebar, not centered in a narrow column */
    main.workspace:has(> #studioPlaceholder:not([hidden]) .sv-video){display:block;grid-template-columns:minmax(0,1fr);max-width:none;width:100%;margin:0;padding:26px 38px}
    #studioPlaceholder:not([hidden]):has(.sv-video){display:block;width:100%;max-width:none;margin:0;padding:0;justify-self:stretch}
    .sv-video{width:100%;max-width:none;margin:0}
    .sv-video{gap:20px}
    .sv-card{border-radius:20px}
    .sv-vhead{padding:24px 28px;gap:20px;text-align:left}
    .sv-vhead>div:first-child{margin-right:auto;text-align:left;align-self:flex-start}
    .sv-vhead h2,.sv-vhead p,.sv-vhead .sv-eyebrow{text-align:left}
    .sv-eyebrow{font-size:10px}
    .sv-vhead h2{font-size:26px;margin:7px 0}
    .sv-vhead p{font-size:12px;font-weight:400;letter-spacing:normal;line-height:1.65}
    .sv-steps{padding:20px 24px;gap:14px}
    .sv-step{gap:11px;font-size:12px}
    .sv-step b{width:34px;height:34px;font-size:12px}
    .sv-step strong{font-size:12px}
    .sv-step small{font-size:10px}
    .sv-main{grid-template-columns:minmax(0,1.45fr) minmax(380px,.9fr);gap:20px}
    .sv-scenes{gap:14px}
    .sv-scene{grid-template-columns:minmax(220px,30%) minmax(0,1fr) 132px;gap:16px;padding:14px;border-radius:15px}
    .sv-thumb{min-height:150px;border-radius:10px}
    .sv-thumb span{font-size:34px}
    .sv-scene-info{padding:5px 0}
    .sv-scene-info h3{font-size:15px;margin-bottom:9px}
    .sv-scene-info p{font-size:12px;line-height:1.65;margin-bottom:12px}
    .sv-meta{gap:7px}
    .sv-chip{font-size:10px;padding:6px 8px}
    .sv-mini-assets{gap:7px;margin-top:12px}
    .sv-mini-assets button{font-size:10px;padding:8px 9px}
    .sv-scene-actions{gap:7px}
    .sv-scene-actions .sv-btn{padding:10px 7px;font-size:10px}
    .sv-btn{font-size:11px;padding:11px 14px}
    .sv-preview{padding:18px}
    .sv-preview-head{padding:2px 2px 14px}
    .sv-preview-head strong{font-size:15px}
    .sv-preview-stage{border-radius:12px;min-height:240px}
    .sv-preview-placeholder{padding:26px}
    .sv-preview-placeholder b{font-size:32px}
    .sv-preview-placeholder span{font-size:12px;line-height:1.65}
    .sv-settings{padding:20px;gap:16px}
    .sv-tabs button{font-size:11px;padding:14px 9px}
    .sv-field label{font-size:10px}
    .sv-field input,.sv-field textarea,.sv-field select{font-size:12px;padding:12px}
    .sv-asset-row{padding:13px;gap:12px}
    .sv-asset-icon{width:36px;height:36px}
    .sv-asset-copy strong{font-size:12px}
    .sv-asset-copy small{font-size:10px}
    .sv-status{padding:13px;font-size:11px;line-height:1.6}
    .sv-asset-placeholder{padding:19px;font-size:11px;line-height:1.7}
    @media(max-width:1250px){.sv-main{grid-template-columns:minmax(0,1.2fr) minmax(340px,.9fr);gap:16px}.sv-scene{grid-template-columns:minmax(170px,28%) minmax(0,1fr) 118px;gap:12px}.sv-thumb{min-height:125px}}
    @media(max-width:1050px){.sv-main{grid-template-columns:1fr}.sv-right{grid-template-columns:1fr 1fr;align-items:start}.sv-steps{gap:8px}.sv-step{gap:8px}}
    @media(max-width:700px){.sv-vhead{padding:18px}.sv-vhead h2{font-size:22px}.sv-main{gap:14px}.sv-scene{grid-template-columns:130px minmax(0,1fr);gap:12px;padding:12px}.sv-scene-actions{grid-column:1/-1;grid-template-columns:repeat(3,minmax(0,1fr))}.sv-thumb{min-height:90px}.sv-right{grid-template-columns:1fr}.sv-steps{grid-template-columns:repeat(5,minmax(76px,1fr));overflow:auto;padding:16px}.sv-step small{display:none}.sv-preview-stage{min-height:190px}}
    @media(max-width:420px){.sv-scene{grid-template-columns:1fr}.sv-thumb{min-height:160px}.sv-scene-actions{grid-template-columns:repeat(2,minmax(0,1fr))}.sv-mode button{padding:7px 6px;font-size:8px}.sv-two{grid-template-columns:1fr}.sv-vhead{padding:15px}.sv-steps{grid-template-columns:repeat(5,minmax(68px,1fr))}}
  `;
  document.head.appendChild(style);

  const beatStyle=document.createElement('style');
  beatStyle.id='svaraSceneBeatStyles';
  beatStyle.textContent=`
    .sv-scene-beats{margin:18px 0 4px;padding:16px;border:1px solid #7770d644;border-radius:13px;background:linear-gradient(145deg,#11182b,#090f1b);display:grid;gap:12px;min-width:0}
    .sv-scene-beats-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}
    .sv-beat-kicker{font-size:8px;letter-spacing:.16em;font-weight:800;color:#a9a2ff}
    .sv-scene-beats-heading h4{margin:4px 0;font-size:15px;color:#edf0ff}
    .sv-scene-beats-heading p{margin:0;color:#8798b2;font-size:9px;line-height:1.5}
    .sv-beat-count{padding:6px 9px;border:1px solid #7168e855;border-radius:8px;background:#242044;color:#c5c0ff;font-size:9px;white-space:nowrap}
    .sv-beat-rail{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}
    .sv-beat-card{min-width:0;padding:7px;border:1px solid #26364d;border-radius:10px;background:#0a1220;color:#dce6f6;text-align:left;cursor:pointer}
    .sv-beat-card[aria-pressed="true"]{border-color:#8177ff;box-shadow:0 0 0 1px #8177ff66,0 8px 24px #5146d822}
    .sv-beat-art{position:relative;display:grid;place-items:center;aspect-ratio:16/9;overflow:hidden;border-radius:7px;background:radial-gradient(ellipse at 65% 20%,#344c80,#18243b 55%,#080e18);border:1px solid #ffffff12}
    .sv-beat-art:before,.sv-beat-art:after{content:'';position:absolute;width:48%;height:65%;border:1px solid #8ca5ff55;border-radius:50%;transform:rotate(-25deg)}
    .sv-beat-art:after{transform:rotate(35deg);width:60%;height:45%}
    .sv-beat-art img{position:absolute;z-index:0;inset:0;width:100%;height:100%;object-fit:cover}.sv-beat-art:before,.sv-beat-art:after{z-index:1;pointer-events:none}.sv-beat-art b{position:absolute;z-index:2;left:7px;top:7px;display:grid;place-items:center;width:25px;height:25px;border-radius:7px;background:#5146c9;color:#fff;font-size:10px}
    .sv-beat-card strong{display:block;margin:7px 1px 2px;font-size:9px;line-height:1.35;overflow-wrap:anywhere}
    .sv-beat-card small{display:block;margin:0 1px;color:#8294ae;font-size:8px}
    .sv-beat-detail{padding:12px;border:1px solid #ffffff12;border-radius:9px;background:#0a1220;display:grid;gap:5px}
    .sv-beat-detail small{color:#a9a2ff;font-size:8px;letter-spacing:.12em;font-weight:800}
    .sv-beat-detail strong{color:#e8edff;font-size:12px}
    .sv-beat-detail p{margin:0;color:#a0aec3;font-size:10px;line-height:1.6}
    .sv-beat-disclaimer{font-size:8px;color:#71839c}
    @media(max-width:620px){.sv-beat-rail{grid-template-columns:repeat(2,minmax(0,1fr))}.sv-scene-beats{padding:11px}}
  `;
  document.head.appendChild(beatStyle);


  function render(root){
    if(root.dataset.videoWorkspaceInitialized==='1')return;
    root.className='studio-domain-placeholder';
    root.innerHTML = `
      <div class="sv-video">
        <section class="sv-card" data-video-header-panel>
          <div class="sv-vhead sv-video-page-heading"><div class="sv-video-heading-copy"><div class="sv-eyebrow">VIDEO</div><div data-video-heading-copy><h2>Bring your story to life</h2><p>Plan, create and direct every scene. You direct &amp; SvaraFlow coordinates the work.</p></div></div><button class="sv-video-collapse" type="button" data-video-heading-toggle aria-expanded="true"><span>Collapse</span><span class="sv-collapse-arrow" aria-hidden="true">↑</span></button></div>
          <div class="sv-workflow" aria-label="Video workflow">

          <div class="sv-workflow-label">YOUR CREATIVE WORKFLOW</div>
          <nav class="sv-workflow-rail sv-guided-rail" data-guided-rail aria-label="Video creation stages">
            <button class="sv-workflow-step active" type="button" data-guided-stage="create" aria-current="step"><span class="sv-workflow-dot">1</span><span><strong>Create</strong><small>Your idea and storyboard</small></span></button>
            <button class="sv-workflow-step" type="button" data-guided-stage="produce" disabled><span class="sv-workflow-dot">2</span><span><strong>Produce</strong><small>SvaraFlow coordinates production</small></span></button>
            <button class="sv-workflow-step" type="button" data-guided-stage="finish" disabled><span class="sv-workflow-dot">3</span><span><strong>Finish</strong><small>Assembly and export · next</small></span></button>
          </nav>
          <p class="sv-guided-status" data-guided-status>Start a new video or open a saved project.</p>
          </div>
        </section>
        <section class="sv-card sv-projects-panel" data-video-projects-panel>
          <div class="sv-vhead"><div><div class="sv-eyebrow">YOUR WORK</div><h2>My Video Projects</h2><p>Open a saved draft or remove a project you no longer need.</p></div><div class="sv-actions"><button class="sv-btn" type="button" data-projects-refresh><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.7-2L20 12M4 12l2.7 5a7 7 0 0 0 11.7-2"/></svg>Refresh List</button><button class="sv-btn primary" type="button" data-video-new><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/></svg>New Video</button><button class="sv-video-collapse" type="button" data-projects-toggle aria-expanded="true"><span>Collapse</span><span class="sv-collapse-arrow" aria-hidden="true">↑</span></button></div></div>
          <div class="sv-projects-list" data-projects-list aria-live="polite"></div>
        </section>
        <section class="sv-card sv-accordion sv-discovery" data-accordion="story" hidden>
          <button class="sv-accordion-head" type="button" data-accordion-toggle="story" aria-expanded="false"><span class="sv-accordion-number">01</span><span class="sv-accordion-title"><strong>Creative Discovery</strong><small>Start with an idea. SvaraFlow<sup>™</sup> helps shape the video.</small></span><span class="sv-accordion-state" data-accordion-state="story">Ready to explore</span><span class="sv-accordion-chevron">⌄</span></button>
          <div class="sv-accordion-body" data-accordion-body="story" hidden>
            <details class="sv-work-section" data-work-section="discover" open><summary><span class="sv-work-index">A</span><span><strong>Discover your idea</strong><small>Set your goal, audience and references.</small></span><span class="sv-work-chevron">⌄</span></summary><div class="sv-work-section-content">
            <p class="sv-accordion-intro">You don't need a finished script or a detailed brief. Tell SvaraFlow<sup>™</sup> what you're trying to achieve, and we'll help you discover the story, format and visual direction.</p>
            <div class="sv-discovery-modes" role="group" aria-label="Choose how to start">
              <button type="button" class="sv-discovery-mode active" data-discovery-mode="discover" aria-pressed="true"><span class="sv-discovery-mode-icon">✧</span><strong>Help me develop my idea</strong><small>Start with a goal, even if the details aren't clear yet.</small></button>
              <button type="button" class="sv-discovery-mode" data-discovery-mode="brief" aria-pressed="false"><span class="sv-discovery-mode-icon">▤</span><strong>I already have a brief</strong><small>Add the material you already have. SvaraFlow<sup>™</sup> can organise your brief, identify gaps and help turn it into a clear creative direction.</small></button>
            </div>
            <div class="sv-setup-grid sv-discovery-fields">
              <label class="sv-field sv-field-wide"><span>What are you trying to achieve?</span><textarea data-discovery-field="idea" rows="4" placeholder="e.g. I need a video to explain what my platform does."></textarea></label>
              <label class="sv-field sv-field-wide"><span>Website or product link <small>(optional)</small></span><input type="url" data-discovery-field="url" placeholder="https://your-platform.com"></label>
              <label class="sv-field"><span>Who is it for? <small>(optional)</small></span><select data-discovery-field="audience"><option value="">Help me decide</option><option>Potential customers</option><option>Existing customers</option><option>Investors or business partners</option><option>Employees or internal teams</option><option>General audience</option><option>Children or young people</option><option>Parents or families</option><option>Business decision-makers</option><option>Developers or technical users</option><option>Students or educators</option><option>Community or non-profit audience</option><option>Government or public sector</option><option>Specific industry or profession</option><option>Internal stakeholders</option><option>Other / multiple audiences</option></select></label>
              <label class="sv-field"><span>What should it do? <small>(optional)</small></span><select data-discovery-field="goal"><option value="">Recommend a goal</option><option>Explain how something works</option><option>Introduce or launch a product</option><option>Encourage sign-ups or sales</option><option>Tell a story or build awareness</option><option>Train or educate</option><option>Demonstrate a product or feature</option><option>Onboard new users</option><option>Provide instructions or a tutorial</option><option>Build trust or explain credibility</option><option>Recruit or attract talent</option><option>Fundraise or attract investment</option><option>Share a customer story or testimonial</option><option>Announce news or an update</option><option>Promote an event</option><option>Raise awareness for a cause</option><option>Entertain or inspire</option><option>Explain a complex topic</option><option>Other / multiple objectives</option></select></label>
              <div class="sv-field sv-field-wide sv-discovery-upload-field"><span>Reference files <small>(optional)</small></span><label class="sv-discovery-upload"><input type="file" data-discovery-files multiple accept=".pdf,.doc,.docx,.txt,.md,.ppt,.pptx,.png,.jpg,.jpeg,.webp" aria-label="Choose reference files"><span class="sv-upload-button">Choose files</span><span>＋ Add a script, brief, presentation or reference images</span><small data-discovery-file-names>No files selected</small></label></div>
            </div>
            <div class="sv-discovery-help"><span>Not sure about the audience or goal? Leave them blank. Discovery will help you decide. You stay in control. Nothing is final until you approve the concept.</span></div>
            <div class="sv-accordion-foot"><span class="sv-setup-note"></span><button class="sv-btn primary" type="button" data-discovery-submit>Shape my idea <span aria-hidden="true">→</span></button></div></div></details>
            <details class="sv-work-section" data-work-section="concept" hidden><summary><span class="sv-work-index">B</span><span><strong>Creative concept</strong><small>Review the direction and scene previews.</small></span><span class="sv-work-chevron">⌄</span></summary><div class="sv-work-section-content">
            <div class="sv-discovery-result" data-discovery-result hidden aria-live="polite"></div>
            <div class="sv-accordion-foot sv-discovery-result-actions" data-discovery-actions hidden><span class="sv-setup-note" data-discovery-result-note>AI concept draft · references are not yet analysed.</span><div class="sv-discovery-action-buttons"><button class="sv-btn" type="button" data-discovery-edit-preserve>Edit my answers</button><button class="sv-btn" type="button" data-discovery-edit>Generate a new idea</button><button class="sv-btn primary" type="button" data-discovery-approve>Approve concept <span aria-hidden="true">→</span></button></div></div></div></details>
          </div>
        </section>
        <section class="sv-card sv-accordion" data-accordion="branding">
          <button class="sv-accordion-head" type="button" data-accordion-toggle="branding" aria-expanded="false"><span class="sv-accordion-number">02</span><span class="sv-accordion-title"><strong>Branding</strong><small>Logos, brand colours, fonts and visual assets</small></span><span class="sv-accordion-state" data-accordion-state="branding">Not started</span><span class="sv-accordion-chevron">⌄</span></button>
          <div class="sv-accordion-body" data-accordion-body="branding" hidden>
            <p class="sv-accordion-intro">Upload your brand assets so scenes can reflect your identity. These selections are currently held in this workspace only; persistent storage and automatic application to generated scenes will be connected in a later phase.</p>
            <div class="sv-brand-grid">
              <label class="sv-brand-upload"><input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" data-brand-upload="logo"><strong>Logo</strong><div class="sv-brand-thumb" data-brand-thumb="logo"><img alt="Uploaded logo thumbnail" hidden><span class="sv-brand-thumb-placeholder" aria-hidden="true">＋</span><button class="sv-brand-thumb-remove" type="button" data-brand-remove="logo" aria-label="Remove uploaded logo" title="Remove logo" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/></svg></button></div><small>PNG, JPG, WebP or SVG</small><span class="sv-brand-file" data-brand-file="logo">No logo uploaded · click to choose</span></label>
              <label class="sv-brand-upload"><input type="file" accept="image/png,image/jpeg,image/webp" data-brand-upload="reference"><strong>Brand imagery</strong><div class="sv-brand-thumb" data-brand-thumb="reference"><img alt="Uploaded brand imagery thumbnail" hidden><span class="sv-brand-thumb-placeholder" aria-hidden="true">＋</span><button class="sv-brand-thumb-remove" type="button" data-brand-remove="reference" aria-label="Remove uploaded brand imagery" title="Remove image" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/></svg></button></div><small>Campaign images or visual references</small><span class="sv-brand-file" data-brand-file="reference">No imagery uploaded · click to choose</span></label>
              <label class="sv-field"><span>Primary brand colour</span><input type="color" value="#6366F1" data-project-field="brandPrimary"></label>
              <label class="sv-field"><span>Secondary brand colour</span><input type="color" value="#818CF8" data-project-field="brandSecondary"></label>
              <label class="sv-field"><span>Brand font / typography notes</span><input data-project-field="brandFont" placeholder="e.g. Inter, bold geometric sans"></label>
              <label class="sv-field"><span>Brand guidelines / notes</span><textarea data-project-field="brandNotes" rows="2" placeholder="Logo usage, clear space, tone, do's and don'ts..."></textarea></label>
            </div>
            <div class="sv-accordion-foot"><span class="sv-setup-note">Brand assets can later be reused across scenes and exports.</span><div class="sv-workflow-actions"><button class="sv-btn skip" type="button" data-workflow-skip="branding">Skip branding</button><button class="sv-btn primary" type="button" data-section-review="branding">Approve &amp; continue →</button></div></div>
          </div>
        </section>
        <section class="sv-card sv-accordion" data-accordion="characters">
          <style>
            [data-accordion="characters"] .sv-accordion-intro{margin:18px 0 22px}
            [data-accordion="characters"] .sv-brand-grid{display:flex;flex-direction:column;gap:18px}
            [data-accordion="characters"] .sv-brand-grid .sv-field{display:flex;flex-direction:column;align-items:stretch;gap:8px;width:100%}
            [data-accordion="characters"] .sv-brand-grid .sv-field:has(>input),[data-accordion="characters"] .sv-brand-grid .sv-field:has(>textarea){padding-top:12px}
            [data-accordion="characters"] .sv-brand-grid .sv-field>span{display:block;text-align:left;padding:0}
            [data-accordion="characters"] .sv-brand-grid .sv-field>input,[data-accordion="characters"] .sv-brand-grid .sv-field>textarea{display:block;width:100%;min-width:0;box-sizing:border-box}
            [data-accordion="characters"] .sv-brand-grid [data-character-description]{min-height:180px}
            [data-accordion="characters"] .sv-brand-grid [data-character-notes]{min-height:130px}
            [data-accordion="characters"] .sv-character-actions{display:flex;justify-content:flex-end;align-items:center;gap:10px;flex-wrap:wrap}
            [data-accordion="characters"] .sv-character-actions{padding-top:12px}
            [data-accordion="characters"] .sv-character-actions .sv-setup-note{margin-right:auto}
            [data-accordion="characters"] .sv-character-actions button{margin-left:auto}
            [data-accordion="characters"] .sv-character-actions--choices button{margin-left:0}
            [data-accordion="characters"] .sv-character-history-heading{font-size:13px;font-weight:700;color:#aebbd0;margin:18px 0 10px}
            [data-accordion="characters"] .sv-character-history-divider{width:100%;height:1px;margin:22px auto 20px;background-image:linear-gradient(90deg,transparent,#ffffff20 12%,#ffffff20 88%,transparent);background-size:100% 1px;background-position:center;background-repeat:no-repeat}
            [data-accordion="characters"] .sv-character-history-heading{margin:0 0 14px}
            [data-accordion="characters"] .sv-character-actions--choices{display:flex;justify-content:flex-end;align-items:center;gap:12px;flex-wrap:wrap;width:100%;box-sizing:border-box}
            [data-accordion="characters"] .sv-character-actions--choices button{margin:0;flex:0 0 auto}
            /* Keep both casting actions grouped together on the right, overriding the casting-section defaults. */
            .sv-character-casting .sv-character-actions--choices{justify-content:flex-end!important;gap:12px!important;width:100%;flex-wrap:nowrap}
            .sv-character-casting .sv-character-actions--choices button{margin:0!important;flex:0 0 auto!important}
            @media(max-width:560px){.sv-character-casting .sv-character-actions--choices{flex-wrap:wrap}.sv-character-casting .sv-character-actions--choices button{max-width:100%}}
            [data-accordion="characters"] .sv-character-history-nav{display:none!important}
            [data-accordion="characters"] .sv-character-history-list{display:flex;gap:12px;width:100%;max-width:100%;min-width:0;box-sizing:border-box;margin-left:0;margin-right:0;overflow-x:auto;overflow-y:hidden;padding:4px 2px 12px;scroll-snap-type:x mandatory;scrollbar-width:thin;overscroll-behavior-x:contain}
            [data-accordion="characters"] .sv-character-history-list{scrollbar-color:#6258e8 #111827;scrollbar-width:thin}[data-accordion="characters"] .sv-character-history-list::-webkit-scrollbar{height:8px}[data-accordion="characters"] .sv-character-history-list::-webkit-scrollbar-track{background:#111827;border:1px solid #263449;border-radius:999px}[data-accordion="characters"] .sv-character-history-list::-webkit-scrollbar-thumb{background:linear-gradient(90deg,#5146d8,#8177ff);border:2px solid #111827;border-radius:999px}[data-accordion="characters"] .sv-character-history-list::-webkit-scrollbar-thumb:hover{background:linear-gradient(90deg,#6b5fff,#a29aff)}[data-accordion="characters"] .sv-character-history-list::-webkit-scrollbar-button{width:0;height:0;display:none}
            [data-accordion="characters"] .sv-character-history-item-wrap{position:relative;flex:0 0 132px;min-width:0}[data-accordion="characters"] .sv-character-history-item{width:100%;box-sizing:border-box;flex:0 0 132px;min-width:0;scroll-snap-align:start;display:flex;flex-direction:column;gap:7px;padding:7px;border:1px solid #263449;border-radius:12px;background:#0b1320;color:#e7edf7;text-align:left;cursor:pointer}
            [data-accordion="characters"] .sv-character-history-preview[aria-pressed="true"]{border-color:#7774ff;box-shadow:0 0 0 1px #7774ff}[data-accordion="characters"] .sv-character-history-menu{position:absolute;right:12px;top:12px;width:30px;height:30px;border:1px solid #ffffff25;border-radius:8px;background:#070d18ef;color:#f2f4ff;font-size:21px;line-height:1;cursor:pointer}[data-accordion="characters"] .sv-character-history-menu:hover{border-color:#8b83ff;background:#242044}
            [data-accordion="characters"] .sv-character-history-item img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:7px;background:#111827}
            [data-accordion="characters"] .sv-character-history-item span{font-size:12px;font-weight:650;overflow-wrap:anywhere}
            [data-accordion="characters"] .sv-character-history-item small{font-size:10px;color:#70e4c0}
            .sv-character-manage-overlay{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;padding:20px;background:#020611cc;backdrop-filter:blur(8px)}.sv-character-manage-dialog{position:relative;width:min(480px,100%);padding:24px;border:1px solid #7774ff55;border-radius:18px;background:linear-gradient(145deg,#151d31,#080e19);box-shadow:0 24px 80px #0009}.sv-character-manage-dialog h3{margin:8px 0 20px;color:#f1f3ff;font-size:21px}.sv-character-manage-dialog .sv-field{display:flex;flex-direction:column;gap:8px}.sv-character-manage-dialog input{box-sizing:border-box;width:100%;padding:12px;border:1px solid #34435d;border-radius:9px;background:#080e19;color:#fff}.sv-character-manage-close{position:absolute;right:14px;top:12px;border:0;background:transparent;color:#cbd4e6;font-size:25px;cursor:pointer}.sv-character-manage-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:18px}.sv-character-manage-actions .danger{border-color:#b84e5b;color:#ff9da7}.sv-character-manage-note{font-size:11px;line-height:1.5;color:#91a0b8;margin:24px 0 0!important;padding-top:0}[data-accordion="characters"] .sv-character-history-actions{display:flex;flex-direction:column;align-items:center;gap:8px;margin:12px auto 0;max-width:280px}
            [data-accordion="characters"] .sv-character-history-actions button{min-width:180px}
            [data-accordion="characters"] [data-character-activation-status]{text-align:center}

          </style>
          <button class="sv-accordion-head" type="button" data-accordion-toggle="characters" aria-expanded="false"><span class="sv-accordion-number">03</span><span class="sv-accordion-title"><strong>Characters</strong><small>Develop, cast and approve your project characters</small></span><span class="sv-accordion-state" data-accordion-state="characters">Not started</span><span class="sv-accordion-chevron">⌄</span></button>
          <div class="sv-accordion-body" data-accordion-body="characters" hidden>
            <details class="sv-work-section sv-character-work-section" data-character-work-section="a" open>
                <summary><span class="sv-work-index">A</span><span><strong>Character Preferences</strong><small>Choose your creative starting point</small></span><span class="sv-work-chevron">⌄</span></summary>
                <div class="sv-work-section-content" id="sv-character-section-a">
                  <p class="sv-accordion-intro">These choices guide SvaraFlow. Your project brief remains the source of truth.</p>
                  <div class="sv-character-preferences-grid">
                    <label class="sv-field"><span>Character foundation <small>(required)</small></span><select required data-persist-key="character.foundation" data-character-preference="foundation"><option value="Mascot / brand character" selected>Mascot / brand character</option><option value="Human character">Human character</option><option value="Animal character">Animal character</option><option value="Fantasy / imaginary being">Fantasy / imaginary being</option><option value="No recurring character">No recurring character</option></select></label>
                    <label class="sv-field"><span>Visual style <small>(required)</small></span><select required data-persist-key="character.style" data-character-preference="style"><option value="Cinematic 3D animation" selected>Cinematic 3D animation</option><option value="Stylised animated film">Stylised animated film</option><option value="Photorealistic live action">Photorealistic live action</option><option value="Illustrated / graphic">Illustrated / graphic</option><option value="Anime-inspired">Anime-inspired</option><option value="Stop-motion / handcrafted">Stop-motion / handcrafted</option><option value="Let SvaraFlow decide">Let SvaraFlow decide</option></select></label>
                    <label class="sv-field"><span>World and environment <small>(required)</small></span><select required data-persist-key="character.world" data-character-preference="world"><option value="Futuristic / technology" selected>Futuristic / technology</option><option value="Modern / contemporary">Modern / contemporary</option><option value="Natural / outdoors">Natural / outdoors</option><option value="Fantasy / surreal">Fantasy / surreal</option><option value="Historical / period">Historical / period</option><option value="Everyday / relatable">Everyday / relatable</option><option value="Let SvaraFlow decide">Let SvaraFlow decide</option></select></label>
                    <label class="sv-field"><span>Emotional tone <small>(required)</small></span><select required data-persist-key="character.mood" data-character-preference="mood"><option value="Confident and inspiring" selected>Confident and inspiring</option><option value="Warm and friendly">Warm and friendly</option><option value="Bold and dramatic">Bold and dramatic</option><option value="Playful and energetic">Playful and energetic</option><option value="Calm and thoughtful">Calm and thoughtful</option><option value="Mysterious and atmospheric">Mysterious and atmospheric</option><option value="Let SvaraFlow decide">Let SvaraFlow decide</option></select></label>
                    <label class="sv-field"><span>Character rendering <small>(required)</small></span><select required data-persist-key="character.rendering" data-character-preference="rendering"><option value="Stylised" selected>Stylised</option><option value="Semi-realistic">Semi-realistic</option><option value="Photorealistic">Photorealistic</option><option value="Let SvaraFlow decide">Let SvaraFlow decide</option></select></label>
                  </div>
              <div class="sv-settings sv-brand-grid" style="padding:0;gap:14px">
                <label class="sv-field"><span>Character or mascot name <small>(optional)</small></span><input data-persist-key="character.name" data-character-name maxlength="100" placeholder="e.g. Kito the curious meerkat"></label>
                <label class="sv-field"><span>Creative Direction Brief <small>(required)</small></span><textarea required data-persist-key="character.description" data-character-description maxlength="1800" rows="5" placeholder="Describe the character’s role in the story, personality, signature features, materials, outfit and overall feeling…"></textarea></label>
                <label class="sv-field"><span>Details SvaraFlow must preserve</span><textarea data-persist-key="character.notes" data-character-notes maxlength="1000" rows="2" placeholder="Signature colours, proportions, accessories, logo placement or other non-negotiables…"></textarea></label>
              </div>
              
              <div class="sv-workflow-actions sv-character-actions"><button class="sv-btn primary" type="button" data-character-generate>Generate Characters →</button></div>
              </div>
            </details>
            <div class="sv-character-section-divider"></div>
            <div class="sv-character-casting" data-character-casting hidden>
              <details class="sv-work-section sv-character-work-section" data-character-work-section="b">
                <summary><span class="sv-work-index">B</span><span><strong>Character Casting</strong><small>Review scene concepts and choose your visual direction</small></span><span class="sv-work-chevron">⌄</span></summary>
                <div class="sv-work-section-content" id="sv-character-section-b">
              <div data-character-status class="sv-status" role="status" aria-live="polite" hidden></div>
              <div data-character-approved></div>
              <div data-character-history hidden><div class="sv-character-history-divider" aria-hidden="true"></div><div class="sv-character-history-heading">Project character library</div><div data-character-history-nav class="sv-character-history-nav" hidden aria-hidden="true"></div><div data-character-history-list class="sv-character-history-list"></div></div>
              <div data-character-candidates class="sv-character-candidates" aria-live="polite"></div>
              <div class="sv-workflow-actions sv-character-actions sv-character-actions--choices"><button class="sv-btn" type="button" data-character-rotate disabled>Generate 3 New Characters</button><button class="sv-btn primary" type="button" data-character-approve disabled>Approve Character →</button></div>
                </div>
              </details>
            </div>
            
          </div>
            </div>
        </section>
        <section class="sv-card sv-accordion" data-accordion="environment">
          <button class="sv-accordion-head" type="button" data-accordion-toggle="environment" aria-expanded="false"><span class="sv-accordion-number">04</span><span class="sv-accordion-title"><strong>Environments</strong><small>Analyse scenes, generate environment artwork and approve artwork versions</small></span><span class="sv-accordion-state" data-accordion-state="environment">Not started</span><span class="sv-accordion-chevron">⌄</span></button>
          <div class="sv-accordion-body" data-accordion-body="environment" hidden>
            <p class="sv-accordion-intro">Create and refine environment artwork for every storyboard scene. Character assets remain separate and are brought together later in production.</p>
            <details class="sv-work-section sv-character-work-section" data-character-work-section="c" open>
              <summary><span class="sv-work-index">A</span><span><strong>Scene Artwork Studio</strong><small>Create and refine artwork for each storyboard scene</small></span><span class="sv-work-chevron">⌄</span></summary>
              <div class="sv-work-section-content" id="sv-environment-section-a">
                <div class="sv-discovery-result sv-creative-canvas sv-environment-concept-card" data-environment-concept-card>
                  <div class="sv-canvas-top" data-environment-concept-header></div>
                  <div class="sv-canvas-style" data-environment-concept-style></div>
                  <div class="sv-canvas-layout sv-environment-canvas-layout">
                  <section class="sv-canvas-preview" aria-label="Selected scene visual preview">
                    <div class="sv-canvas-preview-top"><span data-environment-scene-number>SCENE 01</span><span data-environment-scene-duration>5 sec</span></div>
                    <div class="sv-canvas-preview-art" data-environment-main-preview><div class="sv-canvas-orbit" aria-hidden="true"></div><div><div class="sv-canvas-art-symbol" aria-hidden="true">✧</div><div class="sv-canvas-art-copy"><small>Visual preview</small><span>Select a scene to review its visual brief.</span></div></div></div>
                    <div class="sv-canvas-preview-bottom"><span data-environment-artwork-state>Artwork not generated</span><span>Scene artwork · versioned</span></div>
                  </section>
                  <section class="sv-canvas-side">
                    <select data-environment-scene hidden aria-hidden="true" tabindex="-1"></select>
                    <div class="sv-canvas-rail sv-environment-scene-rail" data-environment-scene-rail role="group" aria-label="Choose a scene"></div>
                    <div class="sv-canvas-detail" data-environment-brief></div>
                  </section>
                  </div>
                  <section class="sv-scene-beats" aria-label="Visual beats for selected scene">
                    <div class="sv-scene-beats-heading"><div><span class="sv-beat-kicker">SCENE BREAKDOWN</span><h4>Visual Beats</h4><p>Separate visual moments within this scene — not additional storyboard scenes.</p></div><div class="sv-beat-heading-actions"><span class="sv-beat-count" data-environment-beat-count>Not analysed</span><button type="button" class="sv-btn primary" data-environment-beat-analyse>Analyse visual beats →</button></div></div>
                    <div class="sv-beat-rail" data-environment-beat-rail role="group" aria-label="Choose a visual beat"></div>
                    <div class="sv-beat-detail" data-environment-beat-detail aria-live="polite"></div>
                    <div class="sv-beat-disclaimer">Planning preview only · No artwork generated · No credits used</div><div class="sv-beat-approval-row"><p data-environment-analysis-approval-state hidden></p><button type="button" class="sv-btn primary" data-environment-beat-approve hidden disabled>Approve Scene Analysis →</button></div>
                  </section>
                  <div class="sv-canvas-footer"><p class="sv-canvas-takeaway" data-environment-key-message></p><p class="sv-canvas-cta" data-environment-call-to-action></p></div>

                </div>
                <section class="sv-panel3c-control-frame sv-panel3c-refine-frame"><label class="sv-field"><span>Refine the visual direction (optional)</span><textarea data-environment-description maxlength="1800" rows="3" placeholder="Keep the scene action intact. Describe only the visual changes you want…"></textarea></label></section>
                <div data-environment-status class="sv-status" role="status" aria-live="polite" hidden></div>
                <section class="sv-panel3c-control-frame sv-panel3c-versions-frame"><div class="sv-environment-version-heading"><strong>Artwork versions</strong><small>Generate again to create a new version. Previous versions remain available.</small></div>
                <div data-environment-preview class="sv-environment-artwork-grid" aria-live="polite"></div>
                <div class="sv-workflow-actions sv-character-actions"><button class="sv-btn primary" type="button" data-environment-generate disabled>Generate artwork for scene →</button><button class="sv-btn" type="button" data-environment-approve hidden disabled>Approve scene artwork &amp; continue →</button></div></section>
              </div>
            </details>
            <div class="sv-accordion-foot"><span class="sv-setup-note">Approve the completed environment artwork version to continue.</span><div class="sv-workflow-actions"><button class="sv-btn primary" type="button" data-environment-stage-approve disabled>Approve Environments &amp; continue →</button></div></div>
          </div>
        </section>
<section class="sv-card sv-accordion" data-accordion="style">
          <button class="sv-accordion-head" type="button" data-accordion-toggle="style" aria-expanded="false"><span class="sv-accordion-number">05</span><span class="sv-accordion-title"><strong>Visual Style</strong><small>Look, palette, mood and cinematic direction</small></span><span class="sv-accordion-state" data-accordion-state="style">Not started</span><span class="sv-accordion-chevron">⌄</span></button>
          <div class="sv-accordion-body" data-accordion-body="style" hidden>
            <div class="sv-setup-grid">
              <label class="sv-field"><span>Visual direction</span><select data-project-field="visualStyle"><option value="">Choose a visual style</option><option>Cinematic realism</option><option>3D animation</option><option>Stylised illustration</option><option>Anime</option><option>Mixed media</option></select></label>
              <label class="sv-field"><span>Colour palette</span><input data-project-field="palette" placeholder="e.g. midnight blue, violet, warm gold"></label>
              <label class="sv-field sv-field-wide"><span>Visual notes</span><textarea data-project-field="visualNotes" rows="2" placeholder="Lighting, camera language, texture and mood..."></textarea></label>
            </div>
            <div class="sv-accordion-foot"><span class="sv-setup-note">You can change the visual direction later.</span><div class="sv-workflow-actions"><button class="sv-btn primary" type="button" data-section-review="style">Approve &amp; continue →</button></div></div>
          </div>
        </section>
        <section class="sv-card sv-accordion" data-accordion="storyboard">
          <button class="sv-accordion-head" type="button" data-accordion-toggle="storyboard" aria-expanded="false"><span class="sv-accordion-number">06</span><span class="sv-accordion-title"><strong>Storyboard &amp; Concept Reel</strong><small>Your scenes, shots and camera direction</small></span><span class="sv-accordion-state" data-accordion-state="storyboard">0 scenes</span><span class="sv-accordion-chevron">⌄</span></button>
          <div class="sv-accordion-body" data-accordion-body="storyboard" hidden>
            <span class="sv-hidden" data-count>(0)</span>
            <div class="sv-scenes" data-scenes style="padding:10px"></div>
            <div style="padding:0 10px 10px"><button class="sv-add" data-action="add">＋ Add New Scene</button></div>
          </div>
        </section>
        <section class="sv-card sv-accordion" data-accordion="production">
          <button class="sv-accordion-head" type="button" data-accordion-toggle="production" aria-expanded="false"><span class="sv-accordion-number">07</span><span class="sv-accordion-title"><strong>Generate &amp; Assemble</strong><small>Generate, review, edit and export</small></span><span class="sv-accordion-state">Planned</span><span class="sv-accordion-chevron">⌄</span></button>
          <div class="sv-accordion-body" data-accordion-body="production" hidden>
            <p class="sv-accordion-intro">Once your scenes are ready, generate clips, review results, and assemble the finished production with dialogue, music, sound effects and transitions.</p>
            <div class="sv-asset-row"><div class="sv-asset-icon">▣</div><div class="sv-asset-copy"><strong>Video scenes</strong><small>Scene clips, approvals and transitions · planned</small></div><span class="sv-chip">Future phase</span></div>
            <div class="sv-asset-row"><div class="sv-asset-icon">♫</div><div class="sv-asset-copy"><strong>Voice, music &amp; sound</strong><small>Audio lanes, sync controls and export · planned</small></div><span class="sv-chip">Future phase</span></div>
            <div class="sv-accordion-foot"><span class="sv-setup-note">Production tools will become available as the generation pipeline is implemented.</span><button class="sv-btn primary" type="button" data-section-review="production">Mark stage reviewed</button></div>
          </div>
        </section>
        <div class="sv-hidden" aria-hidden="true"><div class="sv-right"><section class="sv-card sv-preview"><div class="sv-preview-head"><strong>Scene Preview</strong><span class="sv-chip" data-preview-state>Baseline needed</span></div><div class="sv-preview-stage" data-preview><div class="sv-preview-placeholder"><b>▶</b><span>Add a scene to see its preview here.</span></div></div><div class="sv-status" style="margin-top:10px" data-global-status role="status">UI foundation ready. Generation remains scene-by-scene.</div></section><section class="sv-card"><div class="sv-tabs" role="tablist"><button class="active" data-tab="settings">Scene Settings</button><button data-tab="assets">Assets</button><button data-tab="prompt">Prompt</button><button data-tab="advanced">Advanced</button></div><div class="sv-settings" data-settings></div></section></div></div>
      </div>`;
    const scenesNode=root.querySelector('[data-scenes]');
    const settingsNode=root.querySelector('[data-settings]');
    const preview=root.querySelector('[data-preview]');
    const globalStatus=root.querySelector('[data-global-status]');
    const previewState=root.querySelector('[data-preview-state]');
    let scenes=seedScenes(), selectedId=null, tab='settings', mode='director', reorder=false, modal=null;
    let videoVoices=[],videoVoicesLoading=null;
    let discoveryConcept=null;
    const discoveryHistory=[];
    let refinementBusy=false;
    const projectReviewed={story:false,characters:false,branding:false,environment:false,style:false};
    const brandFiles={logo:null,reference:null};
    let brandAssets={};
    const selected=()=>scenes.find(s=>s.id===selectedId)||null;
    const setStatus=(message,type='')=>{globalStatus.textContent=message;globalStatus.className='sv-status'+(type?' '+type:'');};
    const renderScenes=()=>{
      root.querySelector('[data-count]').textContent='('+scenes.length+')';
      const storyboardState=root.querySelector('[data-accordion-state="storyboard"]');if(storyboardState)storyboardState.textContent=scenes.length+' scene'+(scenes.length===1?'':'s');
      scenesNode.innerHTML=scenes.map((s,index)=>`<article class="sv-scene ${s.id===selectedId?'selected':''}" data-scene="${esc(s.id)}" tabindex="0" aria-label="Select ${esc(s.title)}">
        <div class="sv-thumb">${s.image?'<img src="'+esc(s.image)+'" alt="Scene reference">':s.video?'<video src="'+esc(s.video)+'" muted playsinline></video>':s.environmentUrl?'<img src="'+esc(s.environmentUrl)+'" alt="Assigned environment reference">':'<span>✧</span>'}</div>
        <div class="sv-scene-info"><h3>${esc(s.title)}</h3><p>${esc(s.description)}</p><div class="sv-meta"><span class="sv-chip">${s.duration}s</span><span class="sv-chip">${s.ratio==='1280:720'?'16:9':s.ratio==='720:1280'?'9:16':s.ratio==='960:960'?'1:1':s.ratio}</span><span class="sv-chip">Runway Gen-4 Turbo</span><span class="sv-chip ${s.status==='Completed'||s.status==='Approved'?'ready':'status'}">${esc(s.status)}</span>${s.environmentId?'<span class="sv-chip ready">Environment assigned</span>':''}</div><div class="sv-mini-assets"><button data-scene-action="image" data-id="${esc(s.id)}">▧ Image</button><button data-scene-action="motion" data-id="${esc(s.id)}">⌁ Motion</button><button data-scene-action="voice" data-id="${esc(s.id)}">♩ Voice</button><button data-scene-action="music" data-id="${esc(s.id)}">♫ Music</button><button data-scene-action="sound" data-id="${esc(s.id)}">◖ Sound</button></div></div>
        <div class="sv-scene-actions"><button class="sv-btn primary" data-scene-action="generate" data-id="${esc(s.id)}">${s.runwayTaskId?'↻ Check status':'✦ Generate'}</button><button class="sv-btn" data-scene-action="preview" data-id="${esc(s.id)}">▷ Preview</button><button class="sv-btn" data-scene-action="edit" data-id="${esc(s.id)}">✎ Edit</button><button class="sv-btn" data-scene-action="duplicate" data-id="${esc(s.id)}">▢ Duplicate</button><button class="sv-btn" data-scene-action="delete" data-id="${esc(s.id)}">⌫ Delete</button></div>
      </article>`).join('');
    };
    const renderPreview=()=>{
      const s=selected();if(!s){previewState.textContent='No scene selected';preview.innerHTML='<div class="sv-preview-placeholder"><b>▶</b><span>Add a scene to see its preview here.</span></div>';return;}previewState.textContent=s.status;
      if(s.video)preview.innerHTML='<video controls playsinline src="'+esc(s.video)+'"></video>';
      else if(s.image)preview.innerHTML='<img src="'+esc(s.image)+'" alt="Selected scene baseline image">';
      else if(s.environmentUrl)preview.innerHTML='<img src="'+esc(s.environmentUrl)+'" alt="Assigned environment reference">';
      else preview.innerHTML='<div class="sv-preview-placeholder"><b>▶</b><span>'+esc(s.title)+'<br>Add a reference image to prepare this scene.</span></div>';
    };
    const field=(label,control)=>'<div class="sv-field"><label>'+label+'</label>'+control+'</div>';
    const renderSettings=()=>{
      const s=selected();if(!s){settingsNode.innerHTML='<div class="sv-asset-placeholder">Add a scene to configure its settings.</div>';return;}let html='';
      if(tab==='settings') html=field('Scene title','<input data-bind="title" value="'+esc(s.title)+'" maxlength="100">')+field('Scene description','<textarea data-bind="description" maxlength="800">'+esc(s.description)+'</textarea>')+'<div class="sv-two">'+field('Duration','<select data-bind="duration"><option value="5" '+(s.duration===5?'selected':'')+'>5 seconds</option><option value="10" '+(s.duration===10?'selected':'')+'>10 seconds</option></select>')+field('Aspect ratio','<select data-bind="ratio"><option value="1280:720" '+(s.ratio==='1280:720'?'selected':'')+'>Landscape · 16:9</option><option value="720:1280" '+(s.ratio==='720:1280'?'selected':'')+'>Portrait · 9:16</option><option value="1104:832" '+(s.ratio==='1104:832'?'selected':'')+'>Landscape · 4:3</option><option value="832:1104" '+(s.ratio==='832:1104'?'selected':'')+'>Portrait · 3:4</option><option value="960:960" '+(s.ratio==='960:960'?'selected':'')+'>Square · 1:1</option><option value="1584:672" '+(s.ratio==='1584:672'?'selected':'')+'>Wide · 2.36:1</option></select>')+'</div>'+field('Generation model','<select disabled><option>Runway Gen-4 Turbo · connected</option><option>Other providers · planned</option></select>')+'<div class="sv-asset-placeholder">Scene baseline image: '+(s.image?'Ready':'Not selected')+'<br>Voiceovers can be generated from the Voice Library. Music and sound effects will follow.</div>';
      else if(tab==='assets') html='<div class="sv-asset-row"><div class="sv-asset-icon">▧</div><div class="sv-asset-copy"><strong>Reference image</strong><small>'+(s.image?'Image attached':'Choose a local image for this scene')+'</small></div><button class="sv-btn" data-settings-action="image">Choose</button><input class="sv-hidden" data-image-input type="file" accept="image/png,image/jpeg,image/webp"></div><div class="sv-asset-row"><div class="sv-asset-icon">♩</div><div class="sv-asset-copy"><strong>Voice</strong><small>'+(s.voiceAssetUrl?'Voiceover generated':'Generate narration from Voice Library')+'</small></div><button class="sv-btn" data-settings-action="voice">Select</button></div><div class="sv-asset-row"><div class="sv-asset-icon">♫</div><div class="sv-asset-copy"><strong>Music</strong><small>Sound library integration · placeholder</small></div><button class="sv-btn" data-settings-action="music">Select</button></div><div class="sv-asset-row"><div class="sv-asset-icon">◖</div><div class="sv-asset-copy"><strong>Sound effects</strong><small>Sound library integration · placeholder</small></div><button class="sv-btn" data-settings-action="sound">Select</button></div><div class="sv-asset-placeholder">Voiceover generation is connected. Music and sound-effect selectors will follow.</div>';
      else if(tab==='voice') html=field('Voice','<select data-video-voice-id>'+videoVoices.map(v=>'<option value="'+esc(v.id)+'" '+(s.voiceId===v.id?'selected':'')+'>'+esc(v.name)+' · '+esc(v.region||v.languageName||'')+'</option>').join('')+'</select>')+field('Narration script','<textarea data-video-voice-script maxlength="10000" style="min-height:130px">'+esc(s.voiceScript||s.narration||s.description||'')+'</textarea>')+'<button class="sv-btn primary" data-generate-voiceover '+(videoVoices.length?'':'disabled')+'>✦ Generate voiceover</button>'+(s.voiceAssetUrl?'<div class="sv-asset-row"><div class="sv-asset-copy"><strong>'+esc(s.voiceName||'Generated voiceover')+'</strong><small>Saved in Voice Library</small></div></div><audio controls preload="none" src="'+esc(s.voiceAssetUrl)+'" style="width:100%"></audio>':'<div class="sv-asset-placeholder">Choose a voice and generate narration for this scene. The result is saved to your Voice Library.</div>');
      else if(tab==='prompt') html=field('Motion prompt','<textarea data-bind="prompt" maxlength="2000" style="min-height:150px">'+esc(s.prompt)+'</textarea>')+'<div class="sv-asset-placeholder">Prompts are editable now. SvaraFlow prompt planning and refinement will be connected in a later phase.</div>';
      else html='<div class="sv-asset-placeholder">Advanced generation controls will be added when supported by the selected provider.</div>'+field('Scene approval','<select data-bind="status"><option '+(s.status==='Baseline needed'?'selected':'')+'>Baseline needed</option><option '+(s.status==='Ready to generate'?'selected':'')+'>Ready to generate</option><option '+(s.status==='Approved'?'selected':'')+'>Approved</option><option '+(s.status==='Needs revision'?'selected':'')+'>Needs revision</option></select>');
      settingsNode.innerHTML=html;
    };
    const selectScene=id=>{if(!scenes.some(s=>s.id===id))return;selectedId=id;renderScenes();renderSettings();renderPreview();};
    const chooseImage=()=>{
      const s=selected();if(!s)return;const input=document.createElement('input');input.type='file';input.accept='image/png,image/jpeg,image/webp';input.onchange=()=>{const file=input.files&&input.files[0];if(!file)return;
        if(s.image&&s.image.startsWith('blob:'))URL.revokeObjectURL(s.image);
        const localUrl=URL.createObjectURL(file);s.image=localUrl;s.imageFile=file;s.status='Saving baseline';renderScenes();renderSettings();renderPreview();
        (async()=>{if(!projectId){const saved=await persistVideoProject();if(!saved)throw new Error('Save the project before attaching a scene image.');}
          const form=new FormData();form.append('file',file,file.name);
          const response=await fetch('/api/video/projects/'+encodeURIComponent(projectId)+'/scenes/'+encodeURIComponent(s.id)+'/image',{method:'POST',credentials:'same-origin',body:form});
          const result=await response.json().catch(()=>({}));if(!response.ok||!result.ok)throw new Error(result.error||'Scene image upload failed.');
          if(s.image&&s.image.startsWith('blob:'))URL.revokeObjectURL(s.image);s.image=result.asset.url;s.imageFile=null;s.status='Ready to generate';scheduleProjectSave();renderScenes();renderSettings();renderPreview();setStatus('Baseline image saved to your project.','success');
        })().catch(error=>{s.status='Image upload failed';renderScenes();setStatus(String(error?.message||error),'error');});
      };input.click();
    };
    const loadVideoVoices=async scene=>{
      if(videoVoices.length){renderSettings();return;}
      if(!videoVoicesLoading)videoVoicesLoading=(async()=>{
        const [catalogueResponse,accessResponse]=await Promise.all([
          fetch('/api/voices',{credentials:'same-origin',cache:'no-store'}),
          fetch('/api/voice-access',{credentials:'same-origin',cache:'no-store'})
        ]);
        if(!catalogueResponse.ok||!accessResponse.ok)throw new Error('The Voice Library could not be loaded.');
        const catalogue=await catalogueResponse.json(),access=await accessResponse.json();
        const allowed=new Set(Array.isArray(access.voiceIds)?access.voiceIds.map(String):[]);
        videoVoices=(Array.isArray(catalogue.voices)?catalogue.voices:[]).filter(v=>access.fullCatalogue===true||!allowed.size||allowed.has(String(v.id||''))||allowed.has(String(v.providerVoiceId||''))).map(v=>({id:String(v.id||v.providerVoiceId||''),name:String(v.name||v.id||'Voice'),region:String(v.region||v.languageName||''),providerVoiceId:String(v.providerVoiceId||v.id||'')})).filter(v=>v.id&&v.providerVoiceId);
      })();
      try{await videoVoicesLoading;videoVoicesLoading=null;if(!videoVoices.length)throw new Error('No voices are currently available on this account.');renderSettings();}
      catch(error){videoVoicesLoading=null;setStatus(String(error?.message||error),'error');}
    };
    const generateSceneVoiceover=async()=>{
      const scene=selected();if(!scene)return;
      const voiceSelect=settingsNode.querySelector('[data-video-voice-id]'),scriptInput=settingsNode.querySelector('[data-video-voice-script]');
      const voice=videoVoices.find(item=>item.id===voiceSelect?.value)||videoVoices[0],script=String(scriptInput?.value||'').trim();
      if(!voice){setStatus('Choose an available voice before generating narration.','error');return;}
      if(!script){setStatus('Add the narration script for this scene.','error');return;}
      const button=settingsNode.querySelector('[data-generate-voiceover]');if(button){button.disabled=true;button.textContent='Generating…';}
      scene.voiceId=voice.id;scene.voiceName=voice.name;scene.voiceScript=script;
      try{
        const response=await fetch('/api/voice/generate',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({voiceId:voice.id,providerVoiceId:voice.providerVoiceId,text:script,format:'mp3',speed:1,stability:50})});
        if(!response.ok){const error=await response.json().catch(()=>({}));throw new Error(error.error||'Voice generation failed.');}
        const audio=await response.blob();if(!audio.size)throw new Error('The voice provider returned an empty audio file.');
        const generationId=response.headers.get('X-SvaraONE-Generation-ID');if(!generationId)throw new Error('Voice generation completed but no library record was returned.');
        const creditsRemaining=Number(response.headers.get('X-SvaraONE-Credits-Remaining'));
        const historyResponse=await fetch('/api/voice/generations?limit=100',{credentials:'same-origin',cache:'no-store'});
        const history=historyResponse.ok?await historyResponse.json().catch(()=>({})): {};
        const generation=(history.generations||[]).find(item=>item.id===generationId&&item.assetUrl);
        if(!generation)throw new Error('Voiceover was generated, but its saved library audio could not be located yet. Refresh the project and try again.');
        scene.voiceGenerationId=generationId;scene.voiceAssetUrl=generation.assetUrl;scene.voiceFormat=generation.format||'MP3';
        window.dispatchEvent(new CustomEvent('svara:generation-ready',{detail:{generationId,voiceId:voice.id,providerVoiceId:voice.providerVoiceId,voiceName:voice.name,format:'mp3',script,...(Number.isFinite(creditsRemaining)?{creditsRemaining}:{})}}));
        scheduleProjectSave();renderScenes();renderSettings();setStatus('Voiceover generated and saved to your Voice Library.','success');
      }catch(error){setStatus(String(error?.message||error),'error');}
      finally{const current=settingsNode.querySelector('[data-generate-voiceover]');if(current){current.disabled=false;current.textContent='✦ Generate voiceover';}}
    };
    const showPlaceholder=kind=>{const labels={music:'Music selection will connect to Sound Library.',sound:'Sound-effect selection will connect to Sound Library.',motion:'Edit the scene motion prompt in the Prompt tab.'};setStatus(labels[kind]||'This control is reserved for the next implementation phase.');if(kind==='motion'){tab='prompt';renderTabs();renderSettings();}};
    const renderTabs=()=>root.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
    const generate=async s=>{
      const resumeTask=Boolean(s.runwayTaskId);
      if(!resumeTask&&!s.imageFile&&!s.image){selectScene(s.id);tab='assets';renderTabs();renderSettings();setStatus('Add a reference image to this scene before generating.','error');return;}
      if(!resumeTask&&!s.prompt.trim()){selectScene(s.id);tab='prompt';renderTabs();renderSettings();setStatus('Add a motion prompt before generating.','error');return;}
      s.status=resumeTask?'Processing':'Submitting';renderScenes();renderPreview();setStatus(resumeTask?'Checking the existing Runway task…':'Uploading the scene image and submitting to Runway…');
      const button=root.querySelector('[data-scene-action="generate"][data-id="'+s.id+'"]');if(button){button.disabled=true;button.textContent=resumeTask?'Checking…':'Submitting…';}
      try{
        if(!s.runwayTaskId){
          const body=new FormData();
          let sourceFile=s.imageFile;
          if(!sourceFile&&s.image){const imageResponse=await fetch(s.image,{credentials:'same-origin',cache:'no-store'});if(!imageResponse.ok)throw new Error('The saved scene image could not be loaded. Re-upload the baseline image.');const imageBlob=await imageResponse.blob();sourceFile=new File([imageBlob],s.imageAsset?.name||'scene-baseline.png',{type:imageBlob.type||'image/png'});}
          if(!sourceFile)throw new Error('Add a baseline image before generating this scene.');
          body.append('image',sourceFile,sourceFile.name||'scene-baseline.png');body.append('promptText',s.prompt);body.append('ratio',s.ratio);body.append('duration',String(s.duration));
          const response=await fetch('/api/video/runway',{method:'POST',credentials:'same-origin',body});const data=await response.json().catch(()=>({}));
          if(!response.ok)throw new Error(data.error||('Runway request failed ('+response.status+')'));
          const taskId=String(data.id||data.taskId||'');if(!taskId)throw new Error('Runway returned no task ID.');
          s.runwayTaskId=taskId;s.status='Processing';scheduleProjectSave();
        }
        const taskId=String(s.runwayTaskId);
        setStatus('Runway accepted '+s.title+'. The task remains saved while it processes.');
        let finished=false;
        for(let n=0;n<60;n++){
          await new Promise(resolve=>setTimeout(resolve,4000));
          const poll=await fetch('/api/video/runway/tasks/'+encodeURIComponent(taskId),{credentials:'same-origin',cache:'no-store'});
          const state=await poll.json().catch(()=>({}));
          if(!poll.ok)throw new Error(state.error||('Status check failed ('+poll.status+')'));
          const providerStatus=String(state.status||'').toUpperCase();
          if(providerStatus==='SUCCEEDED'){
            const output=Array.isArray(state.output)?state.output[0]:state.output;
            if(!output)throw new Error('Runway returned no video URL.');
            s.video=output;s.status='Completed';delete s.runwayTaskId;finished=true;scheduleProjectSave();break;
          }
          if(providerStatus==='FAILED'||providerStatus==='CANCELED'){
            s.status='Failed';delete s.runwayTaskId;
            throw new Error(state.failure||state.failureCode||'Runway could not generate this scene.');
          }
        }
        if(finished){
          renderScenes();renderPreview();setStatus(s.title+' generated successfully. Preview the result and mark it approved when ready.','success');
        }else{
          s.status='Processing';scheduleProjectSave();renderScenes();renderPreview();
          setStatus(s.title+' is still processing. You can leave this project and select “Check status” when you return.','success');
        }
      }catch(error){
        if(s.runwayTaskId){s.status='Processing';scheduleProjectSave();}
        else s.status='Failed';
        renderScenes();renderPreview();setStatus(String(error?.message||error),'error');
      }
      finally{const b=root.querySelector('[data-scene-action="generate"][data-id="'+s.id+'"]');if(b){b.disabled=false;b.textContent=s.runwayTaskId?'↻ Check status':'✦ Generate';}}
    };
    const addScene=()=>{const n=scenes.length+1,world=savedEnvironments.slice().reverse().find(item=>item&&item.scene==='all');const s={id:'scene-'+Date.now(),title:'Scene '+n+' — New Scene',description:'Describe what happens in this scene.',duration:5,ratio:'1280:720',status:'Baseline needed',image:'',video:'',prompt:'Describe the action, camera movement, lighting and desired visual continuity.',...(world?{environmentId:world.id,environmentUrl:environmentUrl(world)}:{})};scenes.push(s);selectScene(s.id);setStatus(world?'New scene added with the recurring world environment assigned.':'New scene added. Edit the description, attach a baseline image and refine the prompt.');};
    const openProjectMenu=()=>{const wrap=document.createElement('div');wrap.className='sv-modal-backdrop';wrap.innerHTML='<section class="sv-modal" role="dialog" aria-modal="true"><h3>Project actions</h3><div class="sv-asset-placeholder">Project rename, duplicate, templates and history are planned. This milestone keeps the project local to this workspace.</div><div class="sv-modal-foot"><button class="sv-btn" data-close>Close</button></div></section>';wrap.addEventListener('click',e=>{if(e.target===wrap||e.target.closest('[data-close]'))wrap.remove();});root.appendChild(wrap);};
    const renderDiscoveryConcept=(c,result)=>{
      // Replace the prior refinement section before rebuilding the concept; never accumulate C sections.
      const existingRefineHost=root.querySelector('[data-refine-section-host]');
      if(existingRefineHost)existingRefineHost.querySelectorAll('[data-work-section="refine"]').forEach(section=>section.remove());
      const iconPaths={
        format:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6"/>',
        time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        audience:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v2"/>',
        goal:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
        visual:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
        camera:'<rect x="3" y="7" width="12" height="10" rx="2"/><path d="m15 10 6-3v10l-6-3z"/><path d="M6 4h6"/>',
        voice:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/>',
        question:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.3 1.8c-1.2 1.1-1.9 1.4-1.9 3M12 17h.01"/>',
        idea:'<path d="M9 18h6M10 22h4M8 14a6 6 0 1 1 8 0c-1 .8-1.5 1.7-1.5 2h-5c0-.3-.5-1.2-1.5-2z"/>'
      };
      const ico=(name)=>'<svg class="sv-concept-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(iconPaths[name]||iconPaths.idea)+'</svg>';
      const list=items=>items.map(item=>'<li>'+esc(item)+'</li>').join('');
      const scenesMarkup=c.sceneOutline.map((scene,index)=>'<button type="button" class="sv-canvas-thumb '+(index===0?'active':'')+'" data-concept-scene-select="'+index+'" aria-label="Show scene '+(index+1)+': '+esc(scene.title)+'" aria-pressed="'+(index===0?'true':'false')+'"><b>'+String(index+1).padStart(2,'0')+'</b><i aria-hidden="true"></i></button>').join('');
      const sceneDetail=(scene,index)=>'<div class="sv-canvas-detail-head"><div><small>SCENE '+String(index+1).padStart(2,'0')+'</small><h4>'+esc(scene.title)+'</h4></div><span>'+esc(scene.durationSeconds)+' sec</span></div>'+(scene.purpose?'<p class="sv-canvas-purpose">'+esc(scene.purpose)+'</p>':'')+'<div class="sv-canvas-production-panel"><div class="sv-canvas-production-icon">'+ico('camera')+'</div><div class="sv-canvas-production-copy"><section><small>CAMERA</small><p>'+esc(scene.cameraDirection)+'</p></section><section><small>NARRATION</small><p class="'+(scene.narration?'':'sv-canvas-narration-empty')+'">'+esc(scene.narration||'No narration for this scene')+'</p></section></div></div>';
      result.classList.add('sv-creative-canvas');
      const discoverSection=root.querySelector('[data-work-section="discover"]'),conceptSection=root.querySelector('[data-work-section="concept"]'),storyBody=root.querySelector('[data-accordion-body="story"]');
      result.innerHTML='<div class="sv-canvas-top"><div class="sv-canvas-title"><div class="sv-concept-kicker">SVARAFLOW™ <span>·</span> YOUR VIDEO IDEA</div><h3>'+esc(c.title)+'</h3><p class="sv-concept-logline">'+esc(c.logline)+'</p></div><div class="sv-canvas-meta"><span>'+ico('time')+esc(c.durationSeconds)+' sec</span><span>'+ico('format')+esc(c.recommendedFormat)+'</span><span>'+ico('audience')+esc(c.audience)+'</span></div></div><div class="sv-canvas-style"><p>'+esc(c.creativeDirection)+'</p><span>'+esc(c.visualStyle)+'</span><span>'+esc(c.tone)+'</span></div><div class="sv-canvas-layout"><section class="sv-canvas-preview" aria-label="Selected scene visual preview"><div class="sv-canvas-preview-top"><span data-canvas-scene-index>SCENE 01</span><span data-canvas-duration>'+esc(c.sceneOutline[0]?.durationSeconds||0)+' sec</span></div><div class="sv-canvas-preview-art"><div class="sv-canvas-orbit" aria-hidden="true"></div><div><div class="sv-canvas-art-symbol" aria-hidden="true">✧</div><div class="sv-canvas-art-copy"><small>Visual preview</small><span data-canvas-visual>'+esc(c.sceneOutline[0]?.visualDescription||'Your scene preview will appear here.')+'</span></div></div></div><div class="sv-canvas-preview-bottom"><span>Concept frame · not generated</span><span>'+esc(c.recommendedFormat)+'</span></div></section><section class="sv-canvas-side"><div class="sv-canvas-rail" role="group" aria-label="Choose a scene">'+scenesMarkup+'</div><div class="sv-canvas-detail" data-canvas-detail>'+sceneDetail(c.sceneOutline[0],0)+'</div></section></div><div class="sv-canvas-footer"><p class="sv-canvas-takeaway"><strong>THE IDEA</strong>'+esc(c.keyMessage)+'</p><p class="sv-canvas-cta">'+esc(c.callToAction)+'</p></div><details class="sv-concept-more sv-canvas-more"><summary>'+ico('question')+' Questions &amp; assumptions</summary><div><strong>Worth deciding</strong><ul>'+list(c.openQuestions)+'</ul><strong>Assumptions made</strong><ul>'+list(c.assumptions)+'</ul></div></details><div class="sv-draft-note">Concept for your review. Reference files and URLs have not been analysed; scene imagery is illustrative UI only. No images or video have been generated.</div><details class="sv-work-section sv-work-refine" data-work-section="refine" hidden><summary><span class="sv-work-index">C</span><span><strong>Refine with SvaraFlow</strong><small>Fine-tune the concept before approval.</small></span><span class="sv-work-chevron">⌄</span></summary><div class="sv-work-section-content"><section class="sv-refine-panel"><label>What would you like to refine?</label><select data-refine-scope><option value="whole">Overall concept</option><option value="scene">One specific scene</option><option value="visuals">Visual style &amp; camera direction</option><option value="narration">Narration &amp; messaging</option></select><label class="sv-refine-scene-wrap" data-refine-scene-wrap hidden>Scene to refine<select data-refine-scene>'+c.sceneOutline.map((scene,index)=>'<option value="'+index+'">Scene '+(index+1)+' — '+esc(scene.title)+'</option>').join('')+'</select></label><textarea data-refine-request rows="2" maxlength="1200" placeholder="e.g. Keep the story, but make the ending more emotional…"></textarea><div class="sv-refine-actions"><span data-refine-status aria-live="polite"></span><button class="sv-btn primary" type="button" data-refine-submit>Refine concept →</button></div>'+(discoveryHistory.length?'<button class="sv-refine-undo" type="button" data-refine-undo>↶ Undo last refinement</button>':'')+'</section></div></details>';
      // Run this only after result.innerHTML exists: C is created by that markup.
      const refineSection=result.querySelector('[data-work-section="refine"]');
      if(refineSection&&storyBody){
        let host=storyBody.querySelector('[data-refine-section-host]');
        if(!host){host=document.createElement('div');host.dataset.refineSectionHost='1';storyBody.appendChild(host);}
        host.appendChild(refineSection);
        refineSection.hidden=false;
        refineSection.open=false;
        host.hidden=false;
      }
      if(discoverSection)discoverSection.open=false;
      if(conceptSection){conceptSection.hidden=false;conceptSection.open=true;}
      result.querySelectorAll('[data-concept-scene-select]').forEach(button=>button.addEventListener('click',()=>{
        const index=Number(button.dataset.conceptSceneSelect);const scene=c.sceneOutline[index];if(!scene)return;
        result.querySelectorAll('[data-concept-scene-select]').forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
        const number=result.querySelector('[data-canvas-scene-index]');if(number)number.textContent='SCENE '+String(index+1).padStart(2,'0');
        const duration=result.querySelector('[data-canvas-duration]');if(duration)duration.textContent=scene.durationSeconds+' sec';
        const visual=result.querySelector('[data-canvas-visual]');if(visual)visual.textContent=scene.visualDescription;
        const detail=result.querySelector('[data-canvas-detail]');if(detail)detail.innerHTML=sceneDetail(scene,index);
      }));
      const actions=root.querySelector('[data-discovery-actions]');if(actions)actions.hidden=false;
      const note=root.querySelector('[data-discovery-result-note]');if(note)note.textContent='Review the concept. Approving it creates editable storyboard scene cards. No media generated yet.';
      const state=root.querySelector('[data-accordion-state="story"]');if(state){state.textContent='Concept ready for review';state.classList.remove('complete');}
    };
    const workflowStages=[{id:'story',label:'Story & Concept',heading:'Creative Discovery'},{id:'branding',label:'Branding',heading:'Branding'},{id:'characters',label:'Characters',heading:'Characters'},{id:'environment',label:'Environments',heading:'Environments'},{id:'style',label:'Visual Style',heading:'Visual Style'},{id:'storyboard',label:'Storyboard',heading:'Storyboard & Concept Reel'},{id:'production',label:'Production',heading:'Generate & Assemble'}];

    let workflowCurrent=0,workflowApproved=[],workflowProjectActive=false,projectId=crypto.randomUUID(),projectSaveTimer=null,projectSaveBusy=false,projectSaveQueued=false,projectLoading=false;
    let discoveryReferences=[];
    const projectControlKey=el=>el.dataset.persistKey||el.dataset.projectField||el.id||el.name||'';
    const collectProjectData=()=>{
      const fields={};
      root.querySelectorAll('[data-accordion] input:not([type=file]),[data-accordion] textarea,[data-accordion] select').forEach(el=>{const key=projectControlKey(el);if(!key)return;fields[key]={value:el.value,checked:el.type==='checkbox'||el.type==='radio'?el.checked:undefined};});
      const safeScenes=scenes.map(scene=>({...scene,imageFile:undefined,image:typeof scene.image==='string'&&scene.image.startsWith('blob:')?'':scene.image,video:typeof scene.video==='string'&&scene.video.startsWith('blob:')?'':scene.video}));
      const discoveryFields={};
      ['idea','url','audience','goal'].forEach(key=>{discoveryFields[key]=root.querySelector('[data-discovery-field="'+key+'"]')?.value||'';});
      discoveryFields.mode=root.querySelector('[data-discovery-mode].active')?.dataset.discoveryMode||'discover';
      const openSections=Array.from(root.querySelectorAll('details[open][data-work-section],details[open][data-character-work-section]')).map(el=>({type:el.hasAttribute('data-work-section')?'work':'character',key:el.getAttribute(el.hasAttribute('data-work-section')?'data-work-section':'data-character-work-section')}));
      return {version:2,workflowVersion:2,openSections,discoveryFields,discoveryReferences,discoveryConcept,discoveryHistory,fields,scenes:safeScenes,selectedId,tab,mode,projectReviewed,brandAssets,visualBeatAnalysis,brandFileNames:Object.fromEntries(['logo','reference'].map(kind=>[kind,root.querySelector('[data-brand-file="'+kind+'"]')?.textContent||'']))};
    };
    const persistVideoProject=async({currentStage=workflowCurrent,approvedStages=workflowApproved,concept=discoveryConcept,sceneList=scenes}={})=>{
      if(projectLoading)return false;
      if(projectSaveBusy){projectSaveQueued=true;for(let attempt=0;attempt<40&&projectSaveBusy;attempt++)await new Promise(resolve=>setTimeout(resolve,100));if(projectSaveBusy)return false;return persistVideoProject({currentStage,approvedStages,concept,sceneList});}
      projectSaveBusy=true;
      try{
        const data=collectProjectData();data.discoveryConcept=concept;data.scenes=sceneList.map(scene=>({...scene,imageFile:undefined,image:typeof scene.image==='string'&&scene.image.startsWith('blob:')?'':scene.image,video:typeof scene.video==='string'&&scene.video.startsWith('blob:')?'':scene.video}));
        const response=await fetch('/api/video/projects/current',{method:'PUT',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({id:projectId,title:concept?.title||'Untitled video project',currentStage,approvedStages,data})});
        const result=await response.json().catch(()=>({}));
        if(!response.ok||!result.ok)throw new Error(result.error||'Project save failed.');
        projectId=result.id||projectId;
        const savedAt=result.updatedAt?new Date(result.updatedAt).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}):'';
        setStatus('Project saved to your library'+(savedAt?' at '+savedAt:'')+'.','success');
        return true;
      }catch(error){setStatus('Could not save this project. Your work remains open; retry before moving on. '+String(error?.message||''),'error');return false;}
      finally{projectSaveBusy=false;if(projectSaveQueued){projectSaveQueued=false;scheduleProjectSave();}}
    };
    const scheduleProjectSave=()=>{
      if(projectLoading)return;
      clearTimeout(projectSaveTimer);
      projectSaveTimer=setTimeout(()=>{if(!projectSaveBusy)persistVideoProject();else projectSaveQueued=true;},800);
    };
    const restoreProjectData=project=>{
      if(!project?.data)return;
      projectLoading=true;
      try{
        if(projectSaveTimer){clearTimeout(projectSaveTimer);projectSaveTimer=null;}
        projectSaveBusy=false;projectSaveQueued=false;
        discoveryHistory.length=0;characterCandidates=[];selectedCharacterCandidate=-1;characterRoundBusy=false;characterDirectionApproved=false;
        approvedCharacter=null;previewedCharacter=null;savedCharacters=[];savedEnvironments=[];
        visualBeatAnalysis=null;visualBeatAnalysisBusy=false;visualBeatApprovalBusy=false;selectedBeatByScene.clear();
        refinementBusy=false;brandFiles.logo=null;brandFiles.reference=null;
        projectReviewed.story=false;projectReviewed.characters=false;projectReviewed.branding=false;projectReviewed.environment=false;projectReviewed.style=false;
        selectedId=null;tab='settings';mode='director';
        const oldApproved=root.querySelector('[data-character-approved]');if(oldApproved)oldApproved.innerHTML='';
        const oldCandidates=root.querySelector('[data-character-candidates]');if(oldCandidates)oldCandidates.innerHTML='';
        const casting=root.querySelector('[data-character-casting]');if(casting)casting.hidden=true;
        const environmentGenerate=root.querySelector('[data-environment-generate]');if(environmentGenerate)environmentGenerate.disabled=true;
        projectId=project.id||projectId;
        workflowProjectActive=true;
        const data=project.data;
        visualBeatAnalysis=data.visualBeatAnalysis&&Array.isArray(data.visualBeatAnalysis.scenes)?data.visualBeatAnalysis:null;
        if(data.fields&&typeof data.fields==='object'){
          root.querySelectorAll('[data-accordion] input:not([type=file]),[data-accordion] textarea,[data-accordion] select').forEach(el=>{const key=projectControlKey(el),saved=data.fields[key];if(!key||!saved)return;el.value=saved.value??'';if(typeof saved.checked==='boolean')el.checked=saved.checked;});
        }
        const savedBrandAssets=data.brandAssets&&typeof data.brandAssets==='object'?data.brandAssets:{};
        brandAssets={...savedBrandAssets};
        ['logo','reference'].forEach(kind=>{
          const asset=savedBrandAssets[kind],label=root.querySelector('[data-brand-file="'+kind+'"]'),thumb=root.querySelector('[data-brand-thumb="'+kind+'"]'),img=thumb?.querySelector('img'),remove=root.querySelector('[data-brand-remove="'+kind+'"]');
          if(img&&thumb){
            if(img.dataset.savedObjectUrl){URL.revokeObjectURL(img.dataset.savedObjectUrl);delete img.dataset.savedObjectUrl;}
            img.onload=null;img.onerror=null;img.removeAttribute('src');img.hidden=true;thumb.classList.remove('has-image');if(remove)remove.hidden=true;
          }
          if(asset&&asset.id&&label){
            label.textContent=String(asset.name||kind)+' · loading…';
            if(img&&thumb){
              (async()=>{
                try{
                  const response=await fetch('/api/video/projects/'+encodeURIComponent(projectId)+'/brand-assets/'+kind,{credentials:'same-origin',cache:'no-store'});
                  if(!response.ok){const detail=await response.json().catch(()=>({}));throw new Error((detail.error||'Image request failed')+' (HTTP '+response.status+')');}
                  const blob=await response.blob();
                  if(!blob.size)throw new Error('The server returned an empty image.');
                  const objectUrl=URL.createObjectURL(blob);
                  if(projectId!==project.id){URL.revokeObjectURL(objectUrl);return;}
                  img.dataset.savedObjectUrl=objectUrl;
                  await new Promise((resolve,reject)=>{
                    img.onload=()=>{img.hidden=false;fitBrandThumbnail(img);thumb.classList.add('has-image');if(remove)remove.hidden=false;resolve();};
                    img.onerror=()=>reject(new Error('The downloaded file is not a displayable image.'));
                    img.src=objectUrl;
                  });
                  label.textContent=String(asset.name||kind)+' · saved';
                }catch(error){
                  img.hidden=true;thumb.classList.remove('has-image');if(remove)remove.hidden=true;
                  label.textContent=String(asset.name||kind)+' · unavailable';
                  setStatus('Could not reload '+(kind==='logo'?'logo':'brand imagery')+': '+String(error?.message||error),'error');
                }
              })();
            }
          } else {
            const name=String((data.brandFileNames||{})[kind]||'');
            if(label)label.textContent=name&&!/^No (logo uploaded|imagery uploaded|imagery selected)/i.test(name)?name+' · re-upload required':(kind==='logo'?'No logo uploaded · click to choose':'No imagery uploaded · click to choose');
          }
        });
        const savedDiscovery=data.discoveryFields&&typeof data.discoveryFields==='object'?data.discoveryFields:{};
        ['idea','url','audience','goal'].forEach(key=>{const field=root.querySelector('[data-discovery-field="'+key+'"]');if(field&&typeof savedDiscovery[key]==='string')field.value=savedDiscovery[key];});
        const savedMode=savedDiscovery.mode==='brief'?'brief':'discover';
        root.querySelectorAll('[data-discovery-mode]').forEach(button=>{const active=button.dataset.discoveryMode===savedMode;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
        const submitButton=root.querySelector('[data-discovery-submit]');if(submitButton)submitButton.innerHTML=savedMode==='brief'?'Review my brief →':'Shape my idea →';
        discoveryReferences=Array.isArray(data.discoveryReferences)?data.discoveryReferences.filter(item=>item&&item.id&&item.name):[];
        const fileLabel=root.querySelector('[data-discovery-file-names]');if(fileLabel)fileLabel.textContent=discoveryReferences.length?discoveryReferences.map(item=>item.name).join(', '):'No files selected';
        let savedReferencesLabel=root.querySelector('[data-discovery-saved-files]');
        if(!savedReferencesLabel){savedReferencesLabel=document.createElement('div');savedReferencesLabel.dataset.discoverySavedFiles='1';savedReferencesLabel.className='sv-saved-reference-list';root.querySelector('[data-discovery-files]')?.closest('.sv-discovery-upload-field')?.appendChild(savedReferencesLabel);}
        renderSavedDiscoveryReferences();
        discoveryConcept=data.discoveryConcept&&Array.isArray(data.discoveryConcept.sceneOutline)?data.discoveryConcept:null;
        syncEnvironmentSceneOptions();
        discoveryHistory.splice(0,discoveryHistory.length,...(Array.isArray(data.discoveryHistory)?data.discoveryHistory.slice(-10):[]));
        scenes=Array.isArray(data.scenes)?data.scenes.map(scene=>({...scene,imageFile:null,image:typeof scene.image==='string'&&scene.image.startsWith('blob:')?'':scene.image,video:typeof scene.video==='string'&&scene.video.startsWith('blob:')?'':scene.video})):seedScenes();syncEnvironmentSceneOptions();
        selectedId=data.selectedId&&scenes.some(scene=>scene.id===data.selectedId)?data.selectedId:scenes[0]?.id||null;
        tab=data.tab||'settings';mode=data.mode||'director';
        Object.assign(projectReviewed,data.projectReviewed||{});
        savedCharacters=Array.isArray(data.characters)?data.characters:[];
        const restoredCharacter=savedCharacters.filter(item=>item&&item.approvedAt).sort((a,b)=>Date.parse(b.approvedAt||0)-Date.parse(a.approvedAt||0))[0]||null;
        if(restoredCharacter){renderApprovedCharacter(restoredCharacter);const gen=root.querySelector('[data-environment-generate]');if(gen)gen.disabled=false;}
        else{
          approvedCharacter=null;previewedCharacter=null;
          const approved=root.querySelector('[data-character-approved]');if(approved)approved.innerHTML='';
          const gen=root.querySelector('[data-environment-generate]');if(gen)gen.disabled=true;
          const status=root.querySelector('[data-environment-status]');if(status)status.textContent='Approve a character before generating environments.';
        }
        renderSavedCharacterGallery();
        renderSavedEnvironments(Array.isArray(data.environments)?data.environments:[]);
        /* Projects saved before workflowVersion 2 used a six-stage timeline; shift stages after Characters by one to add the dedicated Environments stage. */
        const currentWorkflowVersion=Number(data.workflowVersion||0);
        const migrateStage=n=>currentWorkflowVersion>=2?n:(n>=3?n+1:n);
        workflowApproved=Array.isArray(project.approvedStages)?[...new Set(project.approvedStages.map(Number).filter(n=>Number.isInteger(n)&&n>=0&&n<=6).map(migrateStage))].filter(n=>n<workflowStages.length):[];
        workflowCurrent=Number.isInteger(project.currentStage)?Math.max(0,Math.min(workflowStages.length-1,migrateStage(project.currentStage))):0;
        if(visualBeatAnalysis?.approvedAt&&(visualBeatAnalysis.sourceSignature!==getVisualBeatSourceSignature()||visualBeatAnalysis.approvedSignature!==getVisualBeatSourceSignature()))visualBeatAnalysis={...visualBeatAnalysis,approvedAt:null,approvedSignature:null};
        renderVisualBeatApproval();
        if(discoveryConcept){const result=root.querySelector('[data-discovery-result]');if(result){result.hidden=false;renderDiscoveryConcept(discoveryConcept,result);}const actions=root.querySelector('[data-discovery-actions]');if(actions)actions.hidden=false;}
        renderScenes();renderSettings();renderPreview();renderWorkflow();
        workflowStages.forEach((stage,index)=>{const state=root.querySelector('[data-accordion-state="'+stage.id+'"]');if(state&&workflowApproved.includes(index)){state.textContent=index===0?'Concept approved':index===5?'Storyboard approved':index===2?'Characters approved':index===3?'Environments approved':'Approved';state.classList.add('complete');}});
        goWorkflowStage(workflowCurrent,false);
        root.querySelectorAll('details[data-work-section],details[data-character-work-section]').forEach(el=>{el.open=false;});
        if(Array.isArray(data.openSections)){data.openSections.forEach(item=>{if(!item||typeof item.key!=='string')return;const attr=item.type==='character'?'data-character-work-section':'data-work-section';const section=Array.from(root.querySelectorAll('details['+attr+']')).find(el=>el.getAttribute(attr)===item.key);if(section)section.open=true;});}
        else{const activeBody=root.querySelector('[data-accordion-body="'+workflowStages[workflowCurrent].id+'"]');const defaultSection=activeBody?.querySelector('details[data-work-section]:not([hidden]),details[data-character-work-section]:not([hidden])');if(defaultSection)defaultSection.open=true;}
        setStatus('Saved Video project restored from the database.','success');
      }finally{projectLoading=false;}
    };
    const renderSavedDiscoveryReferences=()=>{
      const host=root.querySelector('[data-discovery-saved-files]');if(!host)return;
      host.innerHTML=discoveryReferences.length?'<small>Saved references</small>'+discoveryReferences.map(item=>'<div class="sv-saved-reference"><span>'+esc(item.name)+'</span><a class="sv-btn" href="/api/video/projects/'+encodeURIComponent(projectId)+'/references/'+encodeURIComponent(item.id)+'" target="_blank" rel="noopener">Download</a><button class="sv-btn" type="button" data-reference-remove="'+esc(item.id)+'">Remove</button></div>').join(''):'';
    };
    const uploadDiscoveryReferences=async files=>{
      const valid=files.filter(file=>file.size>0&&file.size<=10*1024*1024);
      if(valid.length!==files.length)setStatus('Each reference file must be 10 MB or smaller.','error');
      if(!valid.length)return;
      if(!await persistVideoProject()){setStatus('Save the project before uploading reference files.','error');return;}
      for(const file of valid){
        try{
          const form=new FormData();form.append('file',file,file.name);
          const response=await fetch('/api/video/projects/'+encodeURIComponent(projectId)+'/references',{method:'POST',credentials:'same-origin',body:form});
          const result=await response.json().catch(()=>({}));
          if(!response.ok||!result.reference)throw new Error(result.error||('Upload failed for '+file.name));
          discoveryReferences=discoveryReferences.filter(item=>item.name!==result.reference.name);
          discoveryReferences.push(result.reference);
        }catch(error){setStatus(error.message||('Could not save reference '+file.name),'error');}
      }
      const input=root.querySelector('[data-discovery-files]');if(input)input.value='';
      const label=root.querySelector('[data-discovery-file-names]');if(label)label.textContent=discoveryReferences.length?discoveryReferences.map(item=>item.name).join(', '):'No files saved';
      await persistVideoProject();renderSavedDiscoveryReferences();await refreshVideoProjects();
      setStatus('Reference files saved with this project.','success');
    };
    const removeDiscoveryReference=async id=>{
      const item=discoveryReferences.find(ref=>ref.id===id);if(!item)return;
      if(!await confirmVideoProjectDelete('reference file "'+item.name+'"'))return;
      try{
        const response=await fetch('/api/video/projects/'+encodeURIComponent(projectId)+'/references/'+encodeURIComponent(id),{method:'DELETE',credentials:'same-origin'});
        const result=await response.json().catch(()=>({}));
        if(!response.ok)throw new Error(result.error||'Reference file could not be removed.');
        discoveryReferences=discoveryReferences.filter(ref=>ref.id!==id);
        await persistVideoProject();renderSavedDiscoveryReferences();
        const label=root.querySelector('[data-discovery-file-names]');if(label)label.textContent=discoveryReferences.length?discoveryReferences.map(ref=>ref.name).join(', '):'No files selected';
      }catch(error){setStatus(error.message||'Reference file could not be removed.','error');}
    };
    const projectStatusLabel=project=>{
      const approved=Array.isArray(project.approvedStages)?project.approvedStages:[];
      if(approved.includes(5)||Number(project.currentStage)>=6)return 'Storyboard approved';
      if(approved.includes(0))return 'Concept approved';
      return 'Draft';
    };
    const refreshVideoProjects=async()=>{
      const list=root.querySelector('[data-projects-list]');if(!list)return;
      list.innerHTML='<div class="sv-status">Loading your saved projects…</div>';
      try{
        const response=await fetch('/api/video/projects',{credentials:'same-origin'}),data=await response.json().catch(()=>({}));
        if(!response.ok)throw new Error(data.error||'Projects could not be loaded.');
        const projects=Array.isArray(data.projects)?data.projects:[];
        if(!projects.length){list.innerHTML='<div class="sv-project-empty">No saved projects yet. Start with Creative Discovery below; your work will appear here after it is saved.</div>';return;}
        list.innerHTML=projects.map(project=>{
          const updated=project.updatedAt?new Date(project.updatedAt).toLocaleString([], {dateStyle:'medium',timeStyle:'short'}):'';
          return '<article class="sv-project-row" data-project-row="'+esc(project.id)+'"><div class="sv-project-icon" aria-hidden="true">▣</div><div class="sv-project-copy"><strong>'+esc(project.title||'Untitled video project')+'</strong><small>'+esc(projectStatusLabel(project))+' · Updated '+esc(updated)+' · Stage '+(Number(project.currentStage)+1)+'</small></div><div class="sv-project-actions"><button class="sv-btn" type="button" data-project-save-close="'+esc(project.id)+'">Save &amp; Close</button><button class="sv-btn primary" type="button" data-project-open="'+esc(project.id)+'">Open</button><button class="sv-btn danger" type="button" data-project-delete="'+esc(project.id)+'">Delete</button></div></article>';
        }).join('');
      }catch(error){list.innerHTML='<div class="sv-status error">'+esc(error.message||'Projects could not be loaded.')+'</div>';}
    };
    const resetWorkflowTimeline=()=>{
      workflowProjectActive=false;workflowCurrent=0;workflowApproved=[];
      workflowStages.forEach((stage,index)=>{
        const state=root.querySelector('[data-accordion-state="'+stage.id+'"]');
        if(state){state.textContent=index===0?'Not started':'Not started';state.classList.remove('complete');}
        const panel=root.querySelector('[data-accordion="'+stage.id+'"]'),button=root.querySelector('[data-workflow-step="'+index+'"]');
        if(panel){panel.classList.remove('workflow-current');panel.classList.remove('workflow-locked');}
        if(button){button.classList.remove('active','done');button.disabled=index!==0;button.removeAttribute('aria-current');const dot=button.querySelector('.sv-workflow-dot');if(dot)dot.textContent=String(index+1);}
      });
      const status=root.querySelector('[data-workflow-status]');if(status)status.textContent='Start with an idea and work through each stage at your own pace.';
    };
    const startNewVideoProject=()=>{
      workflowProjectActive=true;
      if(projectSaveTimer){clearTimeout(projectSaveTimer);projectSaveTimer=null;}
      projectId=crypto.randomUUID();projectSaveBusy=false;projectSaveQueued=false;projectLoading=false;
      workflowCurrent=0;workflowApproved=[];discoveryConcept=null;discoveryReferences=[];discoveryHistory.length=0;brandAssets={};brandFiles.logo=null;brandFiles.reference=null;scenes=[];selectedId=null;tab='settings';mode='director';
      characterCandidates=[];selectedCharacterCandidate=-1;characterRoundBusy=false;characterDirectionApproved=false;approvedCharacter=null;previewedCharacter=null;savedCharacters=[];savedEnvironments=[];
      visualBeatAnalysis=null;visualBeatAnalysisBusy=false;visualBeatApprovalBusy=false;selectedBeatByScene.clear();refinementBusy=false;
      projectReviewed.story=false;projectReviewed.characters=false;projectReviewed.branding=false;projectReviewed.environment=false;projectReviewed.style=false;
      root.querySelectorAll('[data-accordion] input:not([type=file]),[data-accordion] textarea').forEach(el=>{if(el.type==='checkbox'||el.type==='radio')el.checked=false;else el.value='';});
      root.querySelectorAll('[data-accordion] select').forEach(el=>{el.selectedIndex=0;});
      root.querySelectorAll('[data-discovery-result],[data-discovery-actions]').forEach(el=>{el.hidden=true;});
      root.querySelectorAll('[data-discovery-saved-files]').forEach(el=>{el.innerHTML='';});
      root.querySelectorAll('[data-character-casting]').forEach(el=>{el.hidden=true;const section=el.querySelector('[data-character-work-section="b"]');if(section)section.open=false;});root.querySelectorAll('[data-character-work-section="a"]').forEach(section=>{section.open=true;});root.querySelectorAll('[data-character-work-section="c"]').forEach(section=>{section.open=false;});const envPreview=root.querySelector('[data-environment-preview]');if(envPreview)envPreview.innerHTML='';const envApprove=root.querySelector('[data-environment-approve]');if(envApprove){envApprove.hidden=true;envApprove.disabled=true;}const envStatus=root.querySelector('[data-environment-status]');if(envStatus)envStatus.textContent='Approve a character first to generate an environment.';
      root.querySelectorAll('[data-brand-thumb] img').forEach(img=>{if(img.dataset.savedObjectUrl){URL.revokeObjectURL(img.dataset.savedObjectUrl);delete img.dataset.savedObjectUrl;}img.removeAttribute('src');img.hidden=true;});
      root.querySelectorAll('[data-brand-thumb]').forEach(el=>el.classList.remove('has-image'));
      root.querySelectorAll('[data-brand-remove]').forEach(el=>el.hidden=true);
      const approvedPane=root.querySelector('[data-character-approved]');if(approvedPane)approvedPane.innerHTML='';
      const candidatePane=root.querySelector('[data-character-candidates]');if(candidatePane)candidatePane.innerHTML='';
      const characterCasting=root.querySelector('[data-character-casting]');if(characterCasting)characterCasting.hidden=true;
      renderSavedCharacterGallery();renderCharacterCandidates();renderSavedEnvironments([]);
      const visualStatus=root.querySelector('[data-visual-beat-status]');if(visualStatus)visualStatus.textContent='';
      const environmentGenerate=root.querySelector('[data-environment-generate]');if(environmentGenerate)environmentGenerate.disabled=true;
      root.querySelectorAll('[data-accordion-state]').forEach(el=>{el.textContent='Not started';el.classList.remove('complete');});
      renderScenes();renderSettings();renderPreview();resetWorkflowTimeline();workflowProjectActive=true;renderWorkflow();
      root.querySelectorAll('[data-accordion]').forEach(panel=>{panel.hidden=panel.dataset.accordion!=='story';});
      workflowStages.forEach(stage=>{const body=root.querySelector('[data-accordion-body="'+stage.id+'"]'),toggle=root.querySelector('[data-accordion-toggle="'+stage.id+'"]');if(body)body.hidden=stage.id!=='story';if(toggle)toggle.setAttribute('aria-expanded',String(stage.id==='story'));});
      const headingCopy=root.querySelector('[data-video-heading-copy]'),headingToggle=root.querySelector('[data-video-heading-toggle]');if(headingCopy)headingCopy.hidden=true;if(headingToggle){headingToggle.setAttribute('aria-expanded','false');headingToggle.querySelector('span:first-child').textContent='Expand';headingToggle.querySelector('.sv-collapse-arrow').textContent='↓';}
      const projectList=root.querySelector('[data-projects-list]'),projectToggle=root.querySelector('[data-projects-toggle]');if(projectList)projectList.hidden=false;if(projectToggle){projectToggle.setAttribute('aria-expanded','true');projectToggle.querySelector('span:first-child').textContent='Collapse';projectToggle.querySelector('.sv-collapse-arrow').textContent='↑';}
      root.querySelector('[data-video-projects-panel]')?.setAttribute('data-projects-collapsed','false');
      root.querySelector('[data-accordion="story"]')?.scrollIntoView({block:'start',behavior:'smooth'});
      setStatus('New video project started.','success');
    };
    const closeVideoWorkspace=()=>{
      const headingCopy=root.querySelector('[data-video-heading-copy]'),headingToggle=root.querySelector('[data-video-heading-toggle]');
      if(headingCopy)headingCopy.hidden=false;
      if(headingToggle){headingToggle.setAttribute('aria-expanded','true');headingToggle.querySelector('span:first-child').textContent='Collapse';headingToggle.querySelector('.sv-collapse-arrow').textContent='↑';}
      const projectList=root.querySelector('[data-projects-list]'),projectToggle=root.querySelector('[data-projects-toggle]');
      if(projectList)projectList.hidden=false;
      if(projectToggle){projectToggle.setAttribute('aria-expanded','true');projectToggle.querySelector('span:first-child').textContent='Collapse';projectToggle.querySelector('.sv-collapse-arrow').textContent='↑';}
      const projectsPanel=root.querySelector('[data-video-projects-panel]');if(projectsPanel)projectsPanel.dataset.projectsCollapsed='false';
      /* Save & Close returns to the landing view: hide every workflow panel, not just discovery. */
      resetWorkflowTimeline();
      root.querySelectorAll('[data-accordion]').forEach(panel=>{panel.hidden=true;});
      root.querySelectorAll('[data-accordion-body]').forEach(body=>{body.hidden=true;});
      root.querySelectorAll('[data-accordion-toggle]').forEach(toggle=>toggle.setAttribute('aria-expanded','false'));
      root.querySelectorAll('[data-work-section]').forEach(section=>{section.open=false;});
      root.querySelectorAll('[data-character-work-section]').forEach(section=>{section.open=false;});
      root.querySelectorAll('[data-character-casting]').forEach(section=>{section.hidden=true;});
      root.querySelector('[data-video-header-panel]')?.scrollIntoView({block:'start',behavior:'smooth'});
    };
    const saveAndCloseVideoProject=async id=>{
      const button=root.querySelector('[data-project-save-close="'+CSS.escape(id)+'"]');
      if(button){button.disabled=true;button.textContent='Saving…';}
      try{
        if(String(id)===String(projectId)){
          const saved=await persistVideoProject();
          if(!saved)throw new Error('Project could not be saved. It remains open so you can retry.');
        }
        closeVideoWorkspace();
        setStatus('Project saved and closed.','success');
        refreshVideoProjects();
      }catch(error){setStatus(error.message||'Project could not be saved.','error');}
      finally{if(button&&button.isConnected){button.disabled=false;button.textContent='Save & Close';}}
    };
    const openVideoProject=async id=>{
      setStatus('Opening saved project…');
      try{const response=await fetch('/api/video/projects/'+encodeURIComponent(id),{credentials:'same-origin'}),data=await response.json().catch(()=>({}));if(!response.ok||!data.project)throw new Error(data.error||'Project could not be opened.');restoreProjectData(data.project);const headingCopy=root.querySelector('[data-video-heading-copy]'),headingToggle=root.querySelector('[data-video-heading-toggle]');if(headingCopy)headingCopy.hidden=true;if(headingToggle){headingToggle.setAttribute('aria-expanded','false');headingToggle.querySelector('span:first-child').textContent='Expand';headingToggle.querySelector('.sv-collapse-arrow').textContent='↓';}const projectList=root.querySelector('[data-projects-list]'),projectToggle=root.querySelector('[data-projects-toggle]');if(projectList)projectList.hidden=true;if(projectToggle){projectToggle.setAttribute('aria-expanded','false');projectToggle.querySelector('span:first-child').textContent='Expand';projectToggle.querySelector('.sv-collapse-arrow').textContent='↓';}const projectsPanel=root.querySelector('[data-video-projects-panel]');if(projectsPanel)projectsPanel.dataset.projectsCollapsed='true';const activeStageIndex=workflowCurrent;const activeStageId=workflowStages[activeStageIndex]?.id||'story';root.querySelectorAll('[data-accordion]').forEach(panel=>{const stageId=panel.dataset.accordion;panel.hidden=false;const isActive=stageId===activeStageId;const toggle=panel.querySelector('[data-accordion-toggle="'+stageId+'"]');const body=panel.querySelector('[data-accordion-body="'+stageId+'"]');if(toggle)toggle.setAttribute('aria-expanded',String(isActive));if(body)body.hidden=!isActive;});const activePanel=root.querySelector('[data-accordion="'+activeStageId+'"]');if(activePanel)activePanel.scrollIntoView({block:'start',behavior:'smooth'});setStatus('Saved project opened.','success');}
      catch(error){setStatus(error.message||'Project could not be opened.','error');}
    };
    const confirmVideoProjectDelete=title=>new Promise(resolve=>{
      const backdrop=document.createElement('div');
      backdrop.className='sv-modal-backdrop';
      backdrop.innerHTML='<section class="sv-modal sv-delete-project-modal" role="alertdialog" aria-modal="true" aria-labelledby="sv-delete-project-title" aria-describedby="sv-delete-project-description"><h3 id="sv-delete-project-title">Delete video project?</h3><p id="sv-delete-project-description">You are about to permanently delete <strong class="sv-delete-project-name"></strong> and its saved storyboard. This action cannot be undone.</p><div class="sv-modal-foot"><button class="sv-btn" type="button" data-delete-cancel>Cancel</button><button class="sv-btn sv-btn-danger" type="button" data-delete-confirm>Delete project</button></div></section>';
      backdrop.querySelector('.sv-delete-project-name').textContent=title;
      let settled=false;
      const onKey=event=>{if(event.key==='Escape')finish(false);};
      const finish=value=>{if(settled)return;settled=true;document.removeEventListener('keydown',onKey);backdrop.remove();resolve(value);};
      backdrop.addEventListener('click',event=>{if(event.target===backdrop||event.target.closest('[data-delete-cancel]'))finish(false);else if(event.target.closest('[data-delete-confirm]'))finish(true);});
      document.addEventListener('keydown',onKey);
      root.appendChild(backdrop);
      backdrop.querySelector('[data-delete-cancel]').focus();
    });
    const deleteVideoProject=async id=>{
      const row=Array.from(root.querySelectorAll('[data-project-row]')).find(el=>el.dataset.projectRow===id);
      const title=row?.querySelector('.sv-project-copy strong')?.textContent||'this project';
      if(!await confirmVideoProjectDelete(title))return;
      try{
        const response=await fetch('/api/video/projects/'+encodeURIComponent(id),{method:'DELETE',credentials:'same-origin'}),data=await response.json().catch(()=>({}));
        if(!response.ok)throw new Error(data.error||'Project could not be deleted.');
        if(projectId===id){projectId=crypto.randomUUID();discoveryConcept=null;discoveryHistory.length=0;scenes=seedScenes();selectedId=null;workflowCurrent=0;workflowApproved=[];renderScenes();renderSettings();renderPreview();renderWorkflow();const result=root.querySelector('[data-discovery-result]');if(result){result.innerHTML='';result.hidden=true;}const actions=root.querySelector('[data-discovery-actions]');if(actions)actions.hidden=true;setStatus('Saved project deleted. The workspace is ready for a new idea.','success');}
        await refreshVideoProjects();
      }catch(error){setStatus(error.message||'Project could not be deleted.','error');}
    };
    const loadSavedProject=async()=>{
      projectLoading=true;
      try{const response=await fetch('/api/video/projects/current',{credentials:'same-origin'}),data=await response.json().catch(()=>({}));if(response.ok&&data.project)restoreProjectData(data.project);else if(!response.ok&&response.status!==404)setStatus(data.error||'Saved project could not be loaded.','error');}
      catch(error){setStatus('Saved project could not be loaded. You can continue, but save before leaving.','error');}
      finally{projectLoading=false;}
    };
    const saveWorkflow=()=>{};
    const renderWorkflow=()=>{
      const status=root.querySelector('[data-workflow-status]');
      workflowStages.forEach((stage,index)=>{
        const panel=root.querySelector('[data-accordion="'+stage.id+'"]'),button=root.querySelector('[data-workflow-step="'+index+'"]'),available=workflowProjectActive&&(index===0||workflowApproved.includes(index-1)||workflowCurrent>=index),done=workflowProjectActive&&workflowApproved.includes(index),active=workflowProjectActive&&index===workflowCurrent;
        if(panel){panel.classList.toggle('workflow-locked',!available);panel.classList.toggle('workflow-current',active);if(!available){const body=panel.querySelector('[data-accordion-body]');if(body)body.hidden=true;const head=panel.querySelector('[data-accordion-toggle]');if(head)head.setAttribute('aria-expanded','false');}}
        if(button){button.disabled=!available;button.classList.toggle('active',active);button.classList.toggle('done',done);button.removeAttribute('aria-current');if(active)button.setAttribute('aria-current','step');const dot=button.querySelector('.sv-workflow-dot');if(dot)dot.textContent=done?'✓':String(index+1);}
      });
      if(status){if(!workflowProjectActive)status.textContent='Open a saved project or select New Video to begin.';else{const stage=workflowStages[workflowCurrent],done=workflowApproved.includes(workflowCurrent);status.innerHTML='<strong>'+ (workflowCurrent===6?'Produce':'Create') +' · '+esc(stage.label)+'</strong> · '+(done?'This part is saved. You can return to it at any time.':workflowCurrent===6?'Your approved storyboard is ready for production. Scene generation and audio orchestration are being connected.':'SvaraFlow is helping shape your story, creative assets and storyboard.');}}
      const guidedStage=workflowCurrent===6?'produce':'create';
      const guidedButtons=Array.from(root.querySelectorAll('[data-guided-stage]'));
      guidedButtons.forEach(button=>{
        const key=button.dataset.guidedStage,active=key===guidedStage;
        const available=workflowProjectActive&&(key==='create'||(key==='produce'&&workflowApproved.includes(5)));
        const done=(key==='create'&&workflowApproved.includes(5))||(key==='produce'&&scenes.length>0&&scenes.every(scene=>typeof scene.video==='string'&&scene.video));
        button.disabled=!available;button.classList.toggle('active',active);button.classList.toggle('done',done);
        button.removeAttribute('aria-current');if(active)button.setAttribute('aria-current','step');
        const dot=button.querySelector('.sv-workflow-dot');if(dot)dot.textContent=done?'✓':(key==='create'?'1':key==='produce'?'2':'3');
      });
      const guidedStatus=root.querySelector('[data-guided-status]');
      if(guidedStatus)guidedStatus.textContent=!workflowProjectActive?'Start a new video or open a saved project.':workflowCurrent===6?'Your approved storyboard is saved. Production tools are being connected; assembly and export come after scene generation.':workflowApproved.includes(5)?'Your storyboard is approved. Move to Produce when you are ready.':'SvaraFlow will help shape your idea, creative assets and storyboard in one guided Create stage.';
      if(workflowProjectActive){const state=root.querySelector('[data-accordion-state="'+workflowStages[workflowCurrent].id+'"]');if(state&&!workflowApproved.includes(workflowCurrent)&&workflowCurrent!==0&&state.textContent==='Not started')state.textContent='In progress';}
      saveWorkflow();
    };
    const goWorkflowStage=(index,scroll=true)=>{
      if(index<0||index>6)return;
      if(index>workflowCurrent&&!workflowApproved.includes(index-1))return;
      workflowCurrent=index;renderWorkflow();
      const stage=workflowStages[index];
      if(index===3){const environmentStudio=root.querySelector('[data-character-work-section="c"]');if(environmentStudio)environmentStudio.open=true;}
      workflowStages.forEach((item,itemIndex)=>{
        const itemBody=root.querySelector('[data-accordion-body="'+item.id+'"]');
        const itemHead=root.querySelector('[data-accordion-toggle="'+item.id+'"]');
        const isCurrent=itemIndex===index;
        if(itemBody)itemBody.hidden=!isCurrent;
        if(itemHead){itemHead.setAttribute('aria-expanded',String(isCurrent));const chev=itemHead.querySelector('.sv-accordion-chevron');if(chev)chev.textContent=isCurrent?'⌃':'⌄';}
      });
      const panel=root.querySelector('[data-accordion="'+stage.id+'"]');
      if(index===5){const state=root.querySelector('[data-accordion-state="storyboard"]');if(state)state.textContent=scenes.length+' scenes'+(workflowApproved.includes(5)?' · approved':'');}
      if(scroll){panel?.scrollIntoView({block:'start',behavior:'smooth'});scheduleProjectSave();}
    };
    const approveWorkflowStage=async(id,skipped=false,triggerButton=null)=>{
      const index=workflowStages.findIndex(stage=>stage.id===id);if(index<0)return;
      if(id==='story'&&!discoveryConcept){setStatus('Develop and review a concept before approving this stage.','error');return;}
      if(id==='storyboard'&&!scenes.length){setStatus('Create or approve your concept before approving the storyboard.','error');return;}
      if(id==='environment'){setStatus('Approve the completed environment artwork version using the Environments panel before continuing.','error');return;}
      const nextApproved=[...new Set([...workflowApproved,index])].sort((a,b)=>a-b),nextStage=index<6?index+1:index;
      const state=root.querySelector('[data-accordion-state="'+id+'"]');
      const originalButtonText=triggerButton?.innerHTML;
      if(triggerButton){triggerButton.disabled=true;triggerButton.setAttribute('aria-busy','true');triggerButton.textContent='Saving…';}
      try{
        // Approval is a save boundary: persist all current form values and the next workflow stage before advancing.
        const saveOk=await persistVideoProject({currentStage:nextStage,approvedStages:nextApproved});
        if(!saveOk)return;
        workflowApproved=nextApproved;
        if(state){state.textContent=skipped?'Skipped':id==='story'?'Concept approved':id==='storyboard'?'Storyboard approved':'Approved';state.classList.add('complete');}
        if(index<6){goWorkflowStage(index+1);setStatus((skipped?'Branding skipped':workflowStages[index].heading+' approved')+'. Progress saved. '+workflowStages[index+1].heading+' is now available.','success');}
        else{renderWorkflow();setStatus('Workflow review complete. Project saved. Production capabilities will be enabled as they are implemented.','success');}
      }finally{
        if(triggerButton){triggerButton.disabled=false;triggerButton.removeAttribute('aria-busy');triggerButton.innerHTML=originalButtonText||'Approve & continue →';}
      }
    };
    let characterCandidates=[],selectedCharacterCandidate=-1,characterRoundBusy=false,characterDirectionApproved=false,approvedCharacter=null,previewedCharacter=null,savedCharacters=[],savedEnvironments=[];
    const selectedBeatByScene=new Map();
    let visualBeatAnalysis=null,visualBeatAnalysisBusy=false,visualBeatApprovalBusy=false;
    const characterStatus=(message,type='')=>{const el=root.querySelector('[data-character-status]');if(el){el.textContent=message;el.className='sv-status'+(type?' '+type:'');el.hidden=!message;}};
    const getEnvironmentSceneList=()=>{
      const outline=discoveryConcept&&Array.isArray(discoveryConcept.sceneOutline)?discoveryConcept.sceneOutline:[];
      const pick=(scene,...keys)=>{for(const key of keys){const value=scene&&scene[key];if(value!==undefined&&value!==null&&String(value).trim())return String(value);}return '';};
      const mapScene=(scene,index)=> {
        const title=pick(scene,'title','sceneTitle','name')||('Scene '+(index+1));
        const visual=pick(scene,'visualDescription','visual','visualBrief','artDirection','prompt');
        const purpose=pick(scene,'purpose','sceneDescription','summary','description','action','sceneAction','actionDescription','whatHappens');
        const camera=pick(scene,'cameraDirection','camera','cameraMovement','shotDirection','cameraNotes');
        const narration=pick(scene,'narration','voiceover','voiceOver','voice_over','dialogue','script');
        return {id:String(index),title,durationSeconds:Number(scene.durationSeconds||scene.duration||scene.duration_seconds||5),description:purpose||'Scene description not provided in the approved storyboard.',purpose:purpose||'Scene description not provided in the approved storyboard.',visualDescription:visual||purpose||title,cameraDirection:camera,narration};
      };
      if(outline.length)return outline.map(mapScene);
      return scenes.map(mapScene);
    };
    const renderEnvironmentSceneRail=()=>{
      const rail=root.querySelector('[data-environment-scene-rail]'),select=root.querySelector('[data-environment-scene]');if(!rail||!select)return;
      const list=getEnvironmentSceneList(),current=select.value;
      if(!select.options.length||Array.from(select.options).map(option=>option.value).join('|')!==list.map(scene=>scene.title).join('|'))select.innerHTML=list.map(scene=>'<option value="'+esc(scene.title)+'">'+esc(scene.title)+'</option>').join('');
      if(!list.some(scene=>scene.title===select.value))select.value=list[0]?.title||'';
      rail.innerHTML=list.map((scene,index)=>{const active=scene.title===select.value;return '<button type="button" class="sv-canvas-thumb '+(active?'active':'')+'" data-environment-scene-select="'+esc(scene.title)+'" aria-pressed="'+(active?'true':'false')+'" aria-label="Select scene '+(index+1)+': '+esc(scene.title)+'"><b>'+String(index+1).padStart(2,'0')+'</b><i aria-hidden="true"></i></button>';}).join('');
      updateEnvironmentBrief();
    };


    const getVisualBeatSourceSignature=()=>{
      const fields={};
      ['brandPrimary','brandSecondary','brandFont','brandNotes','visualStyle','palette','visualNotes'].forEach(key=>{const field=root.querySelector('[data-project-field="'+key+'"]');fields[key]=String(field?.value||'').trim();});
      return JSON.stringify({sceneOutline:discoveryConcept?.sceneOutline||[],brand:fields,brandAssets:{logo:brandAssets?.logo?.id||'',reference:brandAssets?.reference?.id||''}});
    };
    const isVisualBeatAnalysisCurrent=()=>Boolean(visualBeatAnalysis?.scenes?.length&&visualBeatAnalysis.sourceSignature&&visualBeatAnalysis.sourceSignature===getVisualBeatSourceSignature());
    const renderVisualBeatApproval=()=>{
      const approve=root.querySelector('[data-environment-beat-approve]'),generate=root.querySelector('[data-environment-generate]');
      const current=isVisualBeatAnalysisCurrent(),approved=current&&Boolean(visualBeatAnalysis?.approvedAt)&&visualBeatAnalysis?.approvedSignature===getVisualBeatSourceSignature();
      const allArtworkReady=current&&(visualBeatAnalysis.scenes||[]).every(scene=>(scene.beats||[]).every(beat=>beat.artworkStatus==='complete'||savedEnvironments.some(item=>item.beatId===beat.id&&item.analysisId===visualBeatAnalysis.analysisId)));const artworkApproved=approved&&allArtworkReady&&Boolean(visualBeatAnalysis.artworkApprovedAt)&&visualBeatAnalysis.artworkApprovedSignature===visualBeatAnalysis.analysisId;if(approve){approve.hidden=!current;approve.disabled=!current||visualBeatApprovalBusy||(artworkApproved);approve.textContent=!approved?'Approve & Generate Artwork →':!allArtworkReady?'Continue Artwork Generation →':!artworkApproved?'Approve Artwork →':'Artwork approved ✓';}
      if(generate){generate.disabled=true;generate.textContent='Generate Artwork · next phase';}
      const legacyApprove=root.querySelector('[data-environment-approve]');if(legacyApprove)legacyApprove.hidden=true;
      const state=root.querySelector('[data-environment-analysis-approval-state]');
      if(state){state.hidden=!current;state.textContent=!approved?'Review all scene beats, then approve the analysis to generate artwork.':!allArtworkReady?'Analysis approved. Artwork is being generated or needs retry.':artworkApproved?'Artwork approved and saved as the current version.':'Artwork generated. Review it, then approve this artwork version.';}
      const stageApprove=root.querySelector('[data-environment-stage-approve]');if(stageApprove){stageApprove.disabled=!artworkApproved||!allArtworkReady;stageApprove.title=stageApprove.disabled?'Generate and approve all scene artwork before continuing.':'';}
    };
    const approveVisualBeatAnalysis=async button=>{
      if(visualBeatApprovalBusy||!isVisualBeatAnalysisCurrent()){environmentStatus('The storyboard or brand settings have changed. Analyse the scenes again before approving.','error');renderVisualBeatApproval();return;}
      visualBeatApprovalBusy=true;
      const alreadyApproved=Boolean(visualBeatAnalysis.approvedAt);
      const artworkReady=(visualBeatAnalysis.scenes||[]).every(scene=>(scene.beats||[]).every(beat=>beat.artworkStatus==='complete'||savedEnvironments.some(item=>item.beatId===beat.id&&item.analysisId===visualBeatAnalysis.analysisId)));
      const artworkApproved=Boolean(visualBeatAnalysis.artworkApprovedAt)&&visualBeatAnalysis.artworkApprovedSignature===visualBeatAnalysis.analysisId;
      const showBusy=label=>{if(button){button.disabled=true;button.classList.add('is-generating');button.innerHTML='<span class="sv-generation-spinner" aria-hidden="true"></span><span>'+esc(label)+'</span>';}};
      showBusy(alreadyApproved?(artworkReady?'Saving artwork approval…':'Generating Artwork…'):'Saving approval…');
      try{
        if(alreadyApproved&&artworkReady&&!artworkApproved){visualBeatAnalysis={...visualBeatAnalysis,artworkApprovedAt:new Date().toISOString(),artworkApprovedSignature:visualBeatAnalysis.analysisId};if(!await persistVideoProject())throw new Error('Artwork approval could not be saved. Please retry.');environmentStatus('Artwork approved. The new artwork version is now ready for the next stage.','success');return;}
        if(!alreadyApproved){
          visualBeatAnalysis={...visualBeatAnalysis,approvedAt:new Date().toISOString(),approvedSignature:getVisualBeatSourceSignature()};
          if(!await persistVideoProject())throw new Error('Approval could not be saved. Please retry.');
        }
        environmentStatus('Generating artwork for every visual beat. Your images will appear here as each one is saved…','');
        await generateApprovedBeatArtwork(button);
      }catch(error){
        if(!alreadyApproved)visualBeatAnalysis={...visualBeatAnalysis,approvedAt:null,approvedSignature:null};
        environmentStatus(String(error?.message||'Artwork generation could not start.').slice(0,350),'error');
      }finally{visualBeatApprovalBusy=false;if(button)button.classList.remove('is-generating');renderVisualBeatApproval();}
    };

    const generateApprovedBeatArtwork=async button=>{
      if(!visualBeatAnalysis?.approvedAt||visualBeatAnalysis.approvedSignature!==getVisualBeatSourceSignature())throw new Error('Approve the current scene analysis before generating artwork.');
      const scenes=visualBeatAnalysis.scenes||[],total=scenes.reduce((sum,s)=>sum+(s.beats||[]).length,0);let completed=0,failed=0;
      for(let si=0;si<scenes.length;si++){
        const scene=scenes[si],sceneInfo=getEnvironmentSceneList()[si];
        for(let bi=0;bi<(scene.beats||[]).length;bi++){
          const beat=scene.beats[bi],existing=savedEnvironments.find(item=>item.beatId===beat.id&&item.analysisId===visualBeatAnalysis.analysisId);
          if(existing){beat.artworkId=existing.id;beat.artworkStatus='complete';completed++;renderEnvironmentBeats(getEnvironmentSceneList()[si]);continue;}
          if(button){button.disabled=true;button.classList.add('is-generating');button.innerHTML='<span class="sv-generation-spinner" aria-hidden="true"></span><span>Generating Artwork…</span>';}
          environmentStatus('Generating Scene '+(si+1)+' · '+beat.title+' ('+(completed+failed+1)+'/'+total+').','');
          const description=[beat.visualDescription,beat.purpose?'Purpose: '+beat.purpose:'',beat.transition?'Transition: '+beat.transition:'',beat.brandColourUsage?'Brand colours: '+beat.brandColourUsage:'',sceneInfo?.cameraDirection?'Camera direction: '+sceneInfo.cameraDirection:''].filter(Boolean).join('\n');
          try{
            const response=await fetch('/api/video/environments/generate',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({projectId,description,scene:scene.sceneTitle||sceneInfo?.title||('Scene '+(si+1)),beatId:beat.id,beatTitle:beat.title,sceneIndex:si,beatIndex:bi,analysisId:visualBeatAnalysis.analysisId})});
            const result=await response.json().catch(()=>({}));if(!response.ok||!result.ok||!result.environment)throw new Error(result.error||'Image generation failed.');
            if(!savedEnvironments.some(item=>item.id===result.environment.id))savedEnvironments.push(result.environment);
            beat.artworkId=result.environment.id;beat.artworkStatus='complete';beat.artworkError='';completed++;await persistVideoProject();
          }catch(error){beat.artworkStatus='failed';beat.artworkError=String(error?.message||'Generation failed.').slice(0,250);failed++;await persistVideoProject();environmentStatus('Scene '+(si+1)+' · '+beat.title+' failed: '+beat.artworkError+'. Continuing with remaining beats.','error');}
          renderEnvironmentBeats(getEnvironmentSceneList()[si]);renderEnvironmentSceneRail();
        }
      }
      await persistVideoProject();renderSavedEnvironments(savedEnvironments);
      environmentStatus('Artwork generation finished: '+completed+' of '+total+' beats saved'+(failed?'; '+failed+' failed. Retry support will be added next.':'')+'.',failed?'error':'success');
    };
    const getSceneVisualBeats=scene=>{const i=getEnvironmentSceneList().findIndex(x=>x.title===scene?.title);return visualBeatAnalysis?.scenes?.find(x=>x.sceneIndex===i)?.beats||[];};
    const renderEnvironmentBeats=scene=>{
      const rail=root.querySelector('[data-environment-beat-rail]'),detail=root.querySelector('[data-environment-beat-detail]'),count=root.querySelector('[data-environment-beat-count]');if(!rail||!detail||!scene)return;
      renderVisualBeatApproval();
      const beats=getSceneVisualBeats(scene),key=scene.title,i=getEnvironmentSceneList().findIndex(x=>x.title===key);
      if(!beats.length){if(count)count.textContent='Not analysed';rail.innerHTML='<div class="sv-beat-empty">SvaraFlow has not analysed this scene yet. Analyse the storyboard to create its visual-beat structure.</div>';detail.innerHTML='<small>SCENE '+String(i+1).padStart(2,'0')+'</small><strong>Awaiting SvaraFlow analysis</strong><p>No images will be generated and no credits will be used during this step.</p>';return;}
      const selected=Math.max(0,Math.min(beats.length-1,Number(selectedBeatByScene.get(key)||0)));selectedBeatByScene.set(key,selected);if(count)count.textContent=beats.length+' visual beat'+(beats.length===1?'':'s');
      const artworkFor=beat=>savedEnvironments.find(item=>item.id===beat.artworkId&&item.analysisId===visualBeatAnalysis.analysisId)||savedEnvironments.find(item=>item.beatId===beat.id&&item.analysisId===visualBeatAnalysis.analysisId);
      rail.innerHTML=beats.map((beat,n)=>{const asset=artworkFor(beat),url=asset?environmentUrl(asset):'';return '<button type="button" class="sv-beat-card" data-environment-beat-select="'+n+'" aria-pressed="'+(n===selected?'true':'false')+'"><span class="sv-beat-art">'+(url?'<img data-artwork-zoom src="'+esc(url)+'" alt="'+esc(beat.title)+' artwork" loading="lazy"><i class="sv-artwork-zoom-glyph" aria-hidden="true">⌕</i>':'')+'<b>'+String(n+1).padStart(2,'0')+'</b></span><strong>'+esc(beat.title)+'</strong><small>'+((asset||beat.artworkStatus==='complete')?'Artwork generated':(beat.artworkStatus==='failed'?'Generation failed':'Artwork not generated'))+'</small></button>';}).join('');
      const beat=beats[selected];
      detail.innerHTML='<small>SCENE '+String(i+1).padStart(2,'0')+' · VISUAL BEAT '+String(selected+1).padStart(2,'0')+'</small><strong>'+esc(beat.title)+'</strong><p>'+esc(beat.visualDescription||beat.purpose||'')+'</p>'+(beat.brandColourUsage?'<p class="sv-beat-transition"><b>BRAND COLOURS</b> '+esc(beat.brandColourUsage)+'</p>':'')+(beat.transition?'<p class="sv-beat-transition"><b>TRANSITION</b> '+esc(beat.transition)+'</p>':'');
    };
    const analyseVisualBeats=async button=>{
      if(visualBeatAnalysisBusy)return;if(!projectId||!discoveryConcept?.sceneOutline?.length){environmentStatus('Approve a storyboard concept before analysing visual beats.','error');return;}
      visualBeatAnalysisBusy=true;const original=button?.textContent||'Analyse visual beats →';if(button){button.disabled=true;button.textContent='Analysing…';}
      environmentStatus('SvaraFlow is analysing every storyboard scene and applying your saved brand colours. No artwork will be generated and no credits will be used.','');
      try{if(!await persistVideoProject())throw new Error('Save the Video project before analysing its scenes.');
        const response=await fetch('/api/video/visual-beats/analyse',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({projectId})}),result=await response.json().catch(()=>({}));
        if(!response.ok||!result.ok||!result.analysis)throw new Error(result.error||'Visual-beat analysis failed.');
        visualBeatAnalysis={...result.analysis,analysisId:crypto.randomUUID(),sourceSignature:getVisualBeatSourceSignature(),approvedAt:null,approvedSignature:null,artworkApprovedAt:null,artworkApprovedSignature:null};if(!await persistVideoProject())throw new Error('Analysis completed, but the project could not be saved in the workspace. Reopen the project to verify its saved analysis.');
        selectedBeatByScene.clear();renderEnvironmentSceneRail();const total=result.analysis.scenes.reduce((sum,x)=>sum+x.beats.length,0);renderVisualBeatApproval();
        environmentStatus('SvaraFlow analysed '+result.analysis.scenes.length+' scenes into '+total+' visual beats. Brand colours applied. No artwork generated; 0 credits used.','success');
      }catch(error){environmentStatus(String(error?.message||'Visual-beat analysis failed.').slice(0,350),'error');}
      finally{visualBeatAnalysisBusy=false;if(button){button.disabled=false;button.textContent=original;}}
    };
    const updateEnvironmentBrief=()=>{
      const select=root.querySelector('[data-environment-scene]');if(!select)return;
      const scene=getEnvironmentSceneList().find(item=>item.title===select.value)||getEnvironmentSceneList()[0];
      const brief=root.querySelector('[data-environment-brief]'),number=root.querySelector('[data-environment-scene-number]'),duration=root.querySelector('[data-environment-scene-duration]'),main=root.querySelector('[data-environment-main-preview]'),state=root.querySelector('[data-environment-artwork-state]'),field=root.querySelector('[data-environment-description]');
      if(!scene){if(brief)brief.innerHTML='<p>Approve a concept in Panel 1B to populate the scene artwork studio.</p>';if(main)main.innerHTML='<div class="sv-artwork-placeholder-mark">✧</div><div class="sv-artwork-placeholder-copy"><small>NO STORYBOARD SCENES</small><p>Approve the Panel 1B concept first.</p></div>';return;}
      const index=getEnvironmentSceneList().findIndex(item=>item.title===scene.title);
      const concept=discoveryConcept||{};
      const header=root.querySelector('[data-environment-concept-header]'),styleLine=root.querySelector('[data-environment-concept-style]');
      if(header)header.innerHTML='<div class="sv-canvas-title"><div class="sv-concept-kicker">SVARAFLOW™ <span>·</span> YOUR VIDEO IDEA</div><h3>'+esc(concept.title||'Approved creative concept')+'</h3><p class="sv-concept-logline">'+esc(concept.logline||'')+'</p></div><div class="sv-canvas-meta"><span><svg class="sv-concept-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'+esc(concept.durationSeconds||'—')+' sec</span><span><svg class="sv-concept-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h6"/></svg>'+esc(concept.recommendedFormat||'Format not specified')+'</span><span><svg class="sv-concept-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v2"/></svg>'+esc(concept.audience||'Audience not specified')+'</span></div>';
      if(styleLine)styleLine.innerHTML='<p>'+esc(concept.creativeDirection||'')+'</p><span>'+esc(concept.visualStyle||'')+'</span><span>'+esc(concept.tone||'')+'</span>';
      const takeaway=root.querySelector('[data-environment-key-message]'),cta=root.querySelector('[data-environment-call-to-action]'),assumptions=root.querySelector('[data-environment-concept-assumptions]');
      if(takeaway)takeaway.innerHTML='<strong>THE IDEA</strong>'+esc(concept.keyMessage||'');
      if(cta)cta.textContent=concept.callToAction||'';
      if(assumptions)assumptions.innerHTML='<strong>Worth deciding</strong><ul>'+((Array.isArray(concept.openQuestions)?concept.openQuestions:[]).map(item=>'<li>'+esc(item)+'</li>').join('')||'<li>No open questions supplied.</li>')+'</ul><strong>Assumptions made</strong><ul>'+((Array.isArray(concept.assumptions)?concept.assumptions:[]).map(item=>'<li>'+esc(item)+'</li>').join('')||'<li>No assumptions supplied.</li>')+'</ul>';
      if(number)number.textContent='SCENE '+String(index+1).padStart(2,'0');if(duration)duration.textContent=scene.durationSeconds+' sec';
      const versions=savedEnvironments.filter(item=>item&&item.scene===scene.title&&(item.beatId?item.analysisId===visualBeatAnalysis?.analysisId:!visualBeatAnalysis?.analysisId)),latest=versions[versions.length-1];
      if(main)main.innerHTML=latest?'<img data-artwork-zoom src="'+esc(environmentUrl(latest))+'" alt="Latest artwork for '+esc(scene.title)+'"><button type="button" class="sv-artwork-zoom" data-artwork-zoom-button aria-label="Enlarge scene artwork" title="View larger">⌕</button>':'<div class="sv-canvas-orbit" aria-hidden="true"></div><div><div class="sv-canvas-art-symbol" aria-hidden="true">✧</div><div class="sv-canvas-art-copy"><small>Visual preview</small><span>'+esc(scene.visualDescription||scene.description||scene.title)+'</span></div></div>';
      if(state)state.textContent=latest?'Artwork available · '+versions.length+' version'+(versions.length===1?'':'s'):'Artwork not generated';
      renderEnvironmentBeats(scene);
      if(brief)brief.innerHTML='<div class="sv-canvas-detail-head"><div><small>SCENE '+String(index+1).padStart(2,'0')+'</small><h4>'+esc(scene.title)+'</h4></div><span>'+scene.durationSeconds+' sec</span></div>'+(scene.purpose?'<p class="sv-canvas-purpose">'+esc(scene.purpose)+'</p>':'')+'<div class="sv-canvas-production-panel"><div class="sv-canvas-production-icon"><svg class="sv-concept-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="13" height="10" rx="2"/><path d="m16 10 5-3v10l-5-3z"/></svg></div><div class="sv-canvas-production-copy"><section><small>CAMERA</small><p>'+esc(scene.cameraDirection||'')+'</p></section><section><small>NARRATION</small><p class="'+(scene.narration?'':'sv-canvas-narration-empty')+'">'+esc(scene.narration||'No narration for this scene')+'</p></section></div></div>';
      if(field&&!field.dataset.userEdited)field.value='';
      const generate=root.querySelector('[data-environment-generate]');if(generate)generate.disabled=!approvedCharacter;
    };
    const syncEnvironmentSceneOptions=()=>{
      const select=root.querySelector('[data-environment-scene]');if(!select)return;
      const current=select.value;
      const list=getEnvironmentSceneList();
      select.innerHTML=list.map((scene,index)=>'<option value="'+esc(scene.title)+'">'+String(index+1).padStart(2,'0')+' · '+esc(scene.title)+'</option>').join('');
      if(list.some(scene=>scene.title===current))select.value=current;else if(list.length)select.value=list[0].title;
      renderEnvironmentSceneRail();
    };
    const environmentStatus=(message,type='')=>{const el=root.querySelector('[data-environment-status]');if(el){el.textContent=message;el.className='sv-status'+(type?' '+type:'');el.hidden=!message;}};
    const renderSavedCharacterGallery=()=>{
      const host=root.querySelector('[data-character-history]'),list=root.querySelector('[data-character-history-list]');
      if(!host||!list)return;
      host.hidden=!savedCharacters.length;
      const ordered=savedCharacters.slice().reverse();
      list.innerHTML=ordered.map(character=>{
        const imageUrl='/api/video/projects/'+encodeURIComponent(projectId)+'/characters/'+encodeURIComponent(character.id);
        return '<div class="sv-character-history-item-wrap"><button type="button" class="sv-character-history-item sv-character-history-preview" data-character-history-preview="'+esc(character.id)+'" aria-label="Preview '+esc(character.name||'Saved character')+'" aria-pressed="'+(previewedCharacter&&previewedCharacter.id===character.id?'true':'false')+'"><img src="'+esc(imageUrl)+'" alt="'+esc(character.name||'Saved character')+'"><span>'+esc(character.name||'Untitled character')+'</span></button><button type="button" class="sv-character-history-menu" data-character-menu="'+esc(character.id)+'" aria-label="Manage '+esc(character.name||'character')+'" title="Manage character">⋯</button></div>';
      }).join('');
      const nav=root.querySelector('[data-character-history-nav]');
      if(nav)nav.hidden=ordered.length<=4;
      const prev=root.querySelector('[data-character-history-prev]'),next=root.querySelector('[data-character-history-next]');
      if(prev)prev.disabled=list.scrollLeft<=2;
      if(next)next.disabled=list.scrollLeft+list.clientWidth>=list.scrollWidth-4;
    };
    const openCharacterManageModal=character=>{
      root.querySelector('[data-character-manage-modal]')?.remove();
      const modal=document.createElement('div');modal.dataset.characterManageModal='1';modal.dataset.characterId=character.id;modal.className='sv-character-manage-overlay';
      modal.innerHTML='<div class="sv-character-manage-dialog" role="dialog" aria-modal="true" aria-labelledby="sv-character-manage-title"><button type="button" class="sv-character-manage-close" data-character-modal-action="cancel" aria-label="Close">×</button><div class="sv-character-kicker">PROJECT CHARACTER LIBRARY</div><h3 id="sv-character-manage-title">Manage character</h3><label class="sv-field"><span>Character name</span><input data-character-rename-input maxlength="100" value="'+esc(character.name||'')+'"></label><div data-character-modal-error class="sv-status error" role="alert" hidden></div><div class="sv-character-manage-actions"><button type="button" class="sv-btn" data-character-modal-action="cancel">Cancel</button><button type="button" class="sv-btn primary" data-character-modal-action="rename">Rename</button><button type="button" class="sv-btn danger" data-character-modal-action="delete">Delete character</button></div><p class="sv-character-manage-note">Deleting a character permanently removes its saved image. Make another character active before deleting the active one.</p></div>';
      root.appendChild(modal);modal.querySelector('[data-character-rename-input]')?.focus();modal.querySelector('[data-character-rename-input]')?.select();
    };
    const previewSavedCharacter=async character=>{
      const approved=root.querySelector('[data-character-approved]');if(!approved||!character)return;
      previewedCharacter=character;
      selectedCharacterCandidate=-1;renderCharacterCandidates();
      const url='/api/video/projects/'+encodeURIComponent(projectId)+'/characters/'+encodeURIComponent(character.id);
      const active=approvedCharacter&&approvedCharacter.id===character.id;
      approved.innerHTML='<div class="sv-character-approved-card"><img alt="'+esc(character.name||'Saved character')+'" src="'+esc(url)+'"><span>'+esc(character.name||'Saved character')+(active?' · Current approved character':' · Preview — not active')+'</span></div>'+(active?'':'<div class="sv-character-history-actions"><button type="button" class="sv-btn primary" data-character-preview-activate>Make Active</button><div data-character-activation-status class="sv-status" role="status" aria-live="polite" hidden></div></div>');
      renderSavedCharacterGallery();
    };
    const renderApprovedCharacter=async character=>{
      approvedCharacter=character||null;
      const casting=root.querySelector('[data-character-casting]'),approved=root.querySelector('[data-character-approved]'),approve=root.querySelector('[data-character-approve]'),rotate=root.querySelector('[data-character-rotate]'),generate=root.querySelector('[data-character-generate]');
      if(!casting||!approved)return;
      if(!character){approved.innerHTML='';if(approve)approve.hidden=false;if(rotate)rotate.hidden=false;if(generate){generate.hidden=false;generate.textContent='Generate Characters →';}return;}
      casting.hidden=false;
      const url='/api/video/projects/'+encodeURIComponent(projectId)+'/characters/'+encodeURIComponent(character.id);
      previewedCharacter=character;
      approved.innerHTML='<div class="sv-character-approved-card"><img alt="'+esc(character.name||'Approved character')+'" src="'+esc(url)+'"><span>'+esc(character.name||'Approved character')+' · Current approved character</span></div>';
      const activationStatus=root.querySelector('[data-character-activation-status]');if(activationStatus){activationStatus.hidden=true;activationStatus.textContent='';}
      if(approve)approve.hidden=false;if(rotate)rotate.hidden=false;if(generate){generate.hidden=false;generate.textContent='Generate Characters →';}
      const b=root.querySelector('[data-character-work-section="b"]');if(b)b.open=true;
      const gen=root.querySelector('[data-environment-generate]');if(gen)gen.disabled=false;
      renderSavedCharacterGallery();
    };
    const environmentUrl=item=>'/api/video/projects/'+encodeURIComponent(projectId)+'/environments/'+encodeURIComponent(item.id);
    const collectProjectArtwork=()=>{
      const items=[],list=getEnvironmentSceneList(),analysis=visualBeatAnalysis?.scenes||[];
      list.forEach((scene,sceneIndex)=>{
        const sceneAssets=savedEnvironments.filter(item=>item&&item.scene===scene.title&&!item.beatId);
        const sceneAsset=sceneAssets[sceneAssets.length-1];
        if(sceneAsset)items.push({kind:'scene',sceneIndex,beatIndex:-1,title:scene.title||('Scene '+(sceneIndex+1)),subtitle:'Scene artwork',url:environmentUrl(sceneAsset),id:sceneAsset.id,description:scene.visualDescription||scene.description||scene.purpose||''});
        const analysisScene=analysis.find((item,index)=>item.sceneIndex===sceneIndex||item.sceneTitle===scene.title)||analysis[sceneIndex];
        (analysisScene?.beats||[]).forEach((beat,beatIndex)=>{
          const asset=savedEnvironments.find(item=>item&&item.beatId===beat.id&&item.analysisSignature===visualBeatAnalysis?.sourceSignature)||savedEnvironments.find(item=>item&&item.id===beat.artworkId);
          if(asset)items.push({kind:'beat',sceneIndex,beatIndex,title:beat.title||('Visual Beat '+(beatIndex+1)),subtitle:'Scene '+String(sceneIndex+1).padStart(2,'0')+' · Beat '+String(beatIndex+1).padStart(2,'0'),url:environmentUrl(asset),id:asset.id,description:beat.visualDescription||beat.purpose||''});
        });
      });
      return items;
    };
    const openArtworkLightbox=(selectedId,filter='all')=>{
      const items=collectProjectArtwork();if(!items.length)return;
      let active=Math.max(0,items.findIndex(item=>item.id===selectedId));
      let currentFilter='all';
      root.querySelector('[data-artwork-lightbox]')?.remove();
      const overlay=document.createElement('div');overlay.className='sv-artwork-lightbox';overlay.dataset.artworkLightbox='1';
      overlay.innerHTML='<section class="sv-reel" role="dialog" aria-modal="true" aria-label="Project artwork gallery"><header class="sv-reel-head"><div class="sv-reel-title"><span class="sv-reel-film-icon">▤</span><div><h3>Project Gallery</h3><p>Full visual reel · '+listSceneCount()+' Scenes · '+items.filter(item=>item.kind==='beat').length+' Visual Beats</p></div></div><button type="button" class="sv-reel-close" aria-label="Close gallery">×</button></header><div class="sv-reel-counter-top" data-reel-counter></div><div class="sv-reel-stage"><button type="button" class="sv-reel-arrow prev" data-reel-prev aria-label="Previous artwork">‹</button><div class="sv-reel-image-wrap"><img data-reel-image alt=""></div><section class="sv-reel-info"><span data-reel-subtitle></span><strong data-reel-title></strong><p data-reel-description></p></section><button type="button" class="sv-reel-arrow next" data-reel-next aria-label="Next artwork">›</button></div><div class="sv-reel-filmstrip-wrap"><div class="sv-reel-filmstrip" data-reel-filmstrip></div></div></section>';
      const close=()=>{document.removeEventListener('keydown',onKey);overlay.remove();};
      const filtered=()=>items.map((item,index)=>({...item,index})).filter(item=>currentFilter==='all'||item.kind===currentFilter);
      const render=()=>{
        const visible=filtered();if(!visible.length)return;
        if(!visible.some(item=>item.index===active))active=visible[0].index;
        const item=items[active],pos=visible.findIndex(entry=>entry.index===active);
        const previewImage=overlay.querySelector('[data-reel-image]');
        const previewFrame=overlay.querySelector('.sv-reel-image-wrap');
        previewImage.onload=()=>{
          previewFrame.style.width='100%';
          previewFrame.style.height='auto';
        };
        previewImage.onerror=()=>{previewFrame.style.width='100%';previewFrame.style.height='auto';};
        previewImage.src=item.url;previewImage.alt=item.title;
        overlay.querySelector('[data-reel-subtitle]').textContent=item.subtitle;
        overlay.querySelector('[data-reel-title]').textContent=item.title;
        overlay.querySelector('[data-reel-description]').textContent=item.description;
        overlay.querySelector('[data-reel-counter]').textContent=(pos+1)+' / '+visible.length;
        overlay.querySelector('[data-reel-prev]').disabled=visible.length<2;
        overlay.querySelector('[data-reel-next]').disabled=visible.length<2;
        overlay.querySelector('[data-reel-filmstrip]').innerHTML=visible.map(entry=>'<button type="button" class="sv-reel-thumb '+(entry.index===active?'active':'')+'" data-reel-index="'+entry.index+'" aria-label="'+esc(entry.subtitle+' '+entry.title)+'"><span class="sv-reel-thumb-image"><img src="'+esc(entry.url)+'" alt="" loading="lazy"></span><small>'+esc(entry.kind==='scene'?'S'+(entry.sceneIndex+1)+' · Scene':'S'+(entry.sceneIndex+1)+' · B'+(entry.beatIndex+1))+'</small></button>').join('');

        overlay.querySelectorAll('[data-reel-filter]').forEach(button=>button.classList.toggle('active',button.dataset.reelFilter===currentFilter));
        overlay.querySelector('[data-reel-filmstrip]').querySelector('[data-reel-index="'+active+'"]')?.scrollIntoView({block:'nearest',inline:'center'});
      };
      const move=direction=>{const visible=filtered();if(visible.length<2)return;const pos=visible.findIndex(item=>item.index===active);active=visible[(pos+direction+visible.length)%visible.length].index;render();};
      const onKey=event=>{if(event.key==='Escape')close();else if(event.key==='ArrowLeft')move(-1);else if(event.key==='ArrowRight')move(1);};
      overlay.addEventListener('click',event=>{
        if(event.target===overlay||event.target.closest('.sv-reel-close'))close();
        else if(event.target.closest('[data-reel-prev]'))move(-1);
        else if(event.target.closest('[data-reel-next]'))move(1);
        else if(event.target.closest('[data-reel-index]')){active=Number(event.target.closest('[data-reel-index]').dataset.reelIndex);render();}
        else if(event.target.closest('[data-reel-dot]')){active=Number(event.target.closest('[data-reel-dot]').dataset.reelDot);render();}
        else if(event.target.closest('[data-reel-filter]')){currentFilter=event.target.closest('[data-reel-filter]').dataset.reelFilter;render();}
      });
      document.addEventListener('keydown',onKey);root.appendChild(overlay);render();overlay.querySelector('.sv-reel-close')?.focus();
    };
    const listSceneCount=()=>getEnvironmentSceneList().length;
    const assignEnvironmentToScope=(item,scope)=>{
      if(!item||!item.id)return 0;
      const target=String(scope||'all');
      const matches=scenes.filter(scene=>target==='all'||String(scene.title||scene.name||'')===target);
      matches.forEach(scene=>{scene.environmentId=item.id;scene.environmentUrl=environmentUrl(item);});
      renderScenes();renderPreview();
      return matches.length;
    };
    const renderSavedEnvironments=async environments=>{
      savedEnvironments=Array.isArray(environments)?environments:[];
      const preview=root.querySelector('[data-environment-preview]'),approve=root.querySelector('[data-environment-approve]');
      if(!preview)return;
      const scope=root.querySelector('[data-environment-scene]')?.value||'all';
      const selectedTitle=scope==='all'?'':scope;
      const selectedVersions=savedEnvironments.filter(item=>!selectedTitle||item.scene===selectedTitle);
      preview.innerHTML=selectedVersions.map((item,index)=>{
        const assigned=scenes.filter(scene=>scene.environmentId===item.id).length;
        return '<div class="sv-environment-card" style="display:grid;grid-template-columns:minmax(0,220px) minmax(0,1fr);gap:12px;align-items:center;padding:12px;margin:10px 0;border:1px solid #ffffff18;border-radius:12px;background:#0b1220"><img alt="Generated artwork version '+(index+1)+'" src="'+esc(environmentUrl(item))+'" style="display:block;width:100%;max-height:240px;object-fit:contain;border-radius:8px;background:#080e18"><div style="display:grid;gap:8px;min-width:0"><strong>'+esc(item.scene==='all'?'Overall world':item.scene||'Scene artwork')+' · Version '+(index+1)+'</strong><small style="color:#9fb0c7">'+esc(String(item.description||'').slice(0,400))+'</small><small style="color:'+(assigned?'#7de6c1':'#9fb0c7')+'">'+(assigned?('Assigned to '+assigned+' storyboard scene'+(assigned===1?'':'s')):'Saved version · available to select')+'</small><div style="display:flex;gap:7px;flex-wrap:wrap"><button type="button" class="sv-btn primary" data-environment-assign="'+esc(item.id)+'">Use this artwork</button></div></div></div>';
      }).join('')||'<div class="sv-asset-placeholder">No artwork generated for this scene yet. Your earlier versions remain saved when you regenerate.</div>';
      renderEnvironmentSceneRail();
      if(approve){approve.hidden=!savedEnvironments.length;approve.disabled=!savedEnvironments.length;}
      if(savedEnvironments.length)environmentStatus('Environment saved. Assign it to the relevant scene or scenes, then approve to continue.','success');
    };
    const generateEnvironment=async button=>{
      if(!approvedCharacter){environmentStatus('Approve a character before generating an environment.','error');return;}
      const scene=String(root.querySelector('[data-environment-scene]')?.value||'all');
      const sceneInfo=getEnvironmentSceneList().find(item=>item.title===scene);
      const userDirection=String(root.querySelector('[data-environment-description]')?.value||'').trim();
      const description=(sceneInfo?'Scene from Panel 1B: '+sceneInfo.title+'. Scene direction: '+sceneInfo.description+'. ':'')+(userDirection?'User visual direction/refinement: '+userDirection:'Generate a visual interpretation faithful to the scene specification from Panel 1B.');
      if(!sceneInfo&&scene==='all'&&!userDirection){environmentStatus('Select a scene or provide an overall visual direction.','error');return;}
      if(description.length>1800){environmentStatus('This scene brief is too long. Shorten the visual direction to 1,800 characters.','error');return;}
      button.disabled=true;const original=button.textContent;button.textContent='Generating…';environmentStatus('SvaraFlow is generating and saving the environment.','');
      try{
        if(!await persistVideoProject())throw new Error('Save the Video project before generating an environment.');
        const response=await fetch('/api/video/environments/generate',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({projectId,description,scene})});
        const result=await response.json().catch(()=>({}));if(!response.ok||!result.ok)throw new Error(result.error||'Environment generation failed.');
        savedEnvironments.push(result.environment);
        const assignedCount=assignEnvironmentToScope(result.environment,scene);
        await renderSavedEnvironments(savedEnvironments);
        const saved=await persistVideoProject({currentStage:2,approvedStages:workflowApproved});if(!saved)throw new Error('Environment generated, but workflow progress could not be saved. Please retry.');
        environmentStatus('Artwork generated and saved as a new version. Previous artwork has been preserved'+(assignedCount?'; assigned to '+assignedCount+' scene'+(assignedCount===1?'':'s'):'')+'. Review the result before continuing.','success');
      }catch(error){environmentStatus(String(error?.message||'Environment generation failed.').slice(0,350),'error');}
      finally{button.disabled=!approvedCharacter;button.textContent=original||'Generate environment →';}
    };

    const renderCharacterCandidates=()=>{
      const grid=root.querySelector('[data-character-candidates]');if(!grid)return;
      grid.innerHTML=characterCandidates.map((item,index)=>'<button type="button" class="sv-character-option" data-character-option="'+index+'" title="'+esc(item.direction||item.label||'')+'" aria-label="'+esc(item.label||'Option '+(index+1))+'" aria-pressed="'+(index===selectedCharacterCandidate?'true':'false')+'"><img src="'+esc(item.imageUrl)+'" alt="'+esc(item.label||'Character option '+(index+1))+'"><span>'+esc(item.label||'Option '+(index+1))+'</span>'+(index===selectedCharacterCandidate?'<span class="sv-character-check" aria-hidden="true">✓</span>':'')+'</button>').join('');
      const approve=root.querySelector('[data-character-approve]'),rotate=root.querySelector('[data-character-rotate]');
      if(approve)approve.disabled=selectedCharacterCandidate<0||characterRoundBusy;
      if(rotate)rotate.disabled=characterRoundBusy;
    };
    const generateCharacterRound=async button=>{
      if(characterRoundBusy)return;
      const name=String(root.querySelector('[data-character-name]')?.value||'').trim(),description=String(root.querySelector('[data-character-description]')?.value||'').trim(),notes=String(root.querySelector('[data-character-notes]')?.value||'').trim();
      if(!description){characterStatus('Complete the required Creative Direction Brief before generating options.','error');root.querySelector('[data-character-description]')?.focus();return;}
      const preferenceFields=[...root.querySelectorAll('[data-character-preference]')];
      const invalidPreference=preferenceFields.find(el=>!el.value||![...el.options].some(option=>option.value===el.value));
      if(invalidPreference){characterStatus('Choose a valid option for '+(invalidPreference.closest('label')?.querySelector('span')?.textContent||'each required direction setting')+'.','error');invalidPreference.focus();return;}
      const casting=root.querySelector('[data-character-casting]');
      const isInitialApproval=!!button?.matches('[data-character-generate]');
      const hadApprovedCharacter=!!approvedCharacter;
      const directionState=root.querySelector('[data-character-direction-state]'),castingState=root.querySelector('[data-character-casting-state]');
      if(isInitialApproval){
        characterDirectionApproved=false;
        if(directionState){directionState.textContent=approvedCharacter?'Approved character retained':'Ready to generate';directionState.classList.toggle('complete',!!approvedCharacter);}
        if(castingState)castingState.textContent=approvedCharacter?'Existing character remains active':'Casting in progress';
      }
      characterRoundBusy=true;const original=button?.textContent;if(button){button.disabled=true;button.setAttribute('aria-busy','true');button.textContent='Generating…';}
      const approve=root.querySelector('[data-character-approve]'),rotate=root.querySelector('[data-character-rotate]'),generate=root.querySelector('[data-character-generate]');
      if(approve)approve.disabled=true;if(rotate)rotate.disabled=true;if(generate)generate.disabled=true;
      if(isInitialApproval&&casting&&!hadApprovedCharacter)casting.hidden=true;
      characterStatus('SvaraFlow is composing your creative direction, then generating three distinct character concepts.','');
      try{
        const projectSaved=await persistVideoProject();
        if(!projectSaved)throw new Error('Save the Video project before generating character options.');
        const response=await fetch('/api/video/characters/generate',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({projectId,name,description,notes,preferences:Object.fromEntries([...root.querySelectorAll('[data-character-preference]')].map(el=>[el.dataset.characterPreference,el.value]))})});
        const result=await response.json().catch(()=>({}));
        if(!response.ok||!result.ok)throw new Error(result.error||'Character generation failed.');
        const candidates=Array.isArray(result.candidates)?result.candidates.filter(item=>item&&typeof item.imageUrl==='string'&&item.imageUrl.trim()):[];
        if(!candidates.length)throw new Error('Image generation did not return any usable character images. Please try again.');
        // Do not reveal Section B until every returned image has actually loaded.
        await Promise.all(candidates.map(item=>new Promise((resolve,reject)=>{
          const image=new Image();
          image.onload=()=>resolve();
          image.onerror=()=>reject(new Error('One or more generated images could not be loaded. Please try again.'));
          image.src=item.imageUrl;
          if(image.complete&&image.naturalWidth>0)resolve();
        })));
        characterCandidates=isInitialApproval?candidates:[];selectedCharacterCandidate=-1;
        savedCharacters=[...savedCharacters,...candidates.filter(candidate=>candidate.id&&!savedCharacters.some(saved=>saved.id===candidate.id)).map(candidate=>({id:candidate.id,name:candidate.name||candidate.label||'Character option',description:candidate.description||description,notes:candidate.notes||notes,key:candidate.key||'',type:candidate.type||'image/png',generatedAt:candidate.generatedAt||new Date().toISOString(),approvedAt:candidate.approvedAt||null,direction:candidate.direction}))];
        renderCharacterCandidates();renderSavedCharacterGallery();
        if(casting)casting.hidden=false;
        if(isInitialApproval&&button){button.hidden=false;button.textContent='Generate Characters →';}
        if(approvedCharacter)await renderApprovedCharacter(approvedCharacter);
        const sectionA=root.querySelector('[data-character-work-section="a"]'),sectionB=root.querySelector('[data-character-work-section="b"]');
        if(sectionA)sectionA.open=false;
        if(sectionB)sectionB.open=true;
        if(castingState){castingState.textContent='Choose a candidate';castingState.classList.add('complete');}
        characterStatus((result.directionSummary?result.directionSummary+' ':'')+'Choose the look that best fits your story. Generate 3 more to explore another direction.','success');
        if(result.creditsRemaining!==undefined){const creditNode=document.getElementById('topCredits');if(creditNode)creditNode.textContent=Number(result.creditsRemaining).toLocaleString();}
      }catch(error){
        if(isInitialApproval){
          characterDirectionApproved=false;
          if(casting&&!approvedCharacter)casting.hidden=true;
          if(button)button.hidden=false;
          if(directionState){directionState.textContent=approvedCharacter?'Approved character retained':'Ready to generate';directionState.classList.toggle('complete',!!approvedCharacter);}
          if(castingState){castingState.textContent=approvedCharacter?'Existing character remains active':'Not started';castingState.classList.toggle('complete',!!approvedCharacter);}
        }
        characterStatus(String(error?.message||'Character generation failed. Credits are refunded if generation fails.').slice(0,350),'error');
      }
      finally{characterRoundBusy=false;if(button){button.disabled=false;button.removeAttribute('aria-busy');button.textContent=button.matches('[data-character-generate]')?'Generate Characters →':'Generate 3 New Characters';}if(generate)generate.disabled=false;renderCharacterCandidates();}
    };
    const approveCharacter=async button=>{
      if(selectedCharacterCandidate<0||!characterCandidates[selectedCharacterCandidate]||characterRoundBusy)return;
      characterRoundBusy=true;const original=button.textContent;button.disabled=true;button.textContent='Saving…';
      try{
        const candidate=characterCandidates[selectedCharacterCandidate];
        const response=candidate.id
          ? await fetch('/api/video/characters/select',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({projectId,characterId:candidate.id})})
          : await fetch('/api/video/characters/approve',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({projectId,name:String(root.querySelector('[data-character-name]')?.value||'').trim(),description:String(root.querySelector('[data-character-description]')?.value||'').trim(),notes:String(root.querySelector('[data-character-notes]')?.value||'').trim(),imageData:candidate.imageUrl})});
        const result=await response.json().catch(()=>({}));
        if(!response.ok||!result.ok)throw new Error(result.error||'The character could not be saved.');
        approvedCharacter=result.character;
        savedCharacters=[...savedCharacters.filter(item=>item.id!==result.character.id),{...result.character}];
        characterCandidates=[];selectedCharacterCandidate=-1;renderCharacterCandidates();renderSavedCharacterGallery();
        await renderApprovedCharacter(result.character);
        const b=root.querySelector('[data-character-work-section="b"]');if(b)b.open=false;
        const gen=root.querySelector('[data-environment-generate]');if(gen)gen.disabled=false;
        projectReviewed.characters=true;
        const state=root.querySelector('[data-accordion-state="characters"]');if(state){state.textContent='Characters approved';state.classList.add('complete');}
        const approved=[...new Set([...workflowApproved,2])].sort((a,b)=>a-b);
        const saveOk=await persistVideoProject({currentStage:3,approvedStages:approved});
        if(!saveOk)throw new Error('Character saved, but project progress could not be saved. Please retry approval.');
        workflowApproved=approved;goWorkflowStage(3);
        setStatus('Characters approved and saved. Panel 4 — Environments is now available.','success');
      }catch(error){characterStatus(String(error?.message||'The character could not be saved.').slice(0,350),'error');}
      finally{characterRoundBusy=false;button.disabled=selectedCharacterCandidate<0;button.textContent=original||'Approve character →';}
    };
    root.addEventListener('toggle',event=>{const el=event.target;if(el instanceof HTMLDetailsElement&&(el.matches('[data-work-section],[data-character-work-section]'))&&!projectLoading)scheduleProjectSave();},true);
    root.addEventListener('click',async event=>{
      if(event.target.closest('[data-accordion-toggle="characters"]'))syncEnvironmentSceneOptions();
      const characterOption=event.target.closest('[data-character-option]');if(characterOption){selectedCharacterCandidate=Number(characterOption.dataset.characterOption);renderCharacterCandidates();return;}
      const manageCharacter=event.target.closest('[data-character-menu]');if(manageCharacter){const item=savedCharacters.find(character=>character.id===manageCharacter.dataset.characterMenu);if(item)openCharacterManageModal(item);return;}
      const modalAction=event.target.closest('[data-character-modal-action]');if(modalAction){
        const modal=root.querySelector('[data-character-manage-modal]');if(!modal)return;const action=modalAction.dataset.characterModalAction;const item=savedCharacters.find(c=>c.id===modal.dataset.characterId);
        if(action==='cancel'){modal.remove();return;}if(!item){modal.remove();return;}
        const showError=message=>{const el=modal.querySelector('[data-character-modal-error]');if(el){el.textContent=message;el.hidden=false;}};
        if(action==='rename'){const name=String(modal.querySelector('[data-character-rename-input]')?.value||'').trim();if(!name||name.length>100){showError('Enter a character name of up to 100 characters.');return;}modalAction.disabled=true;(async()=>{try{const response=await fetch('/api/video/characters/manage',{method:'PATCH',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({projectId,characterId:item.id,name})});const result=await response.json().catch(()=>({}));if(!response.ok||!result.ok)throw new Error(result.error||'Could not rename character.');savedCharacters=savedCharacters.map(c=>c.id===item.id?{...c,...result.character}:c);if(approvedCharacter?.id===item.id)approvedCharacter={...approvedCharacter,...result.character};if(previewedCharacter?.id===item.id)previewedCharacter={...previewedCharacter,...result.character};modal.remove();renderSavedCharacterGallery();if(previewedCharacter?.id===item.id)previewSavedCharacter(previewedCharacter);const ok=await persistVideoProject();if(!ok)characterStatus('Character renamed, but project progress could not be saved.','error');}catch(error){showError(String(error?.message||error));modalAction.disabled=false;}})();return;}
        if(action==='delete'){if(item.approvedAt){showError('Make another character active before deleting this one.');return;}modal.dataset.deleteConfirm='true';const note=modal.querySelector('.sv-character-manage-note');if(note)note.textContent='Are you sure you want to permanently delete '+(item.name||'this character')+' and its saved image? This cannot be undone.';const actions=modal.querySelector('.sv-character-manage-actions');if(actions)actions.innerHTML='<button type="button" class="sv-btn" data-character-modal-action="cancel">Keep character</button><button type="button" class="sv-btn danger" data-character-modal-action="delete-confirm">Yes, delete</button>';return;}if(action==='delete-confirm'){modalAction.disabled=true;(async()=>{try{const response=await fetch('/api/video/characters/manage',{method:'DELETE',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({projectId,characterId:item.id})});const result=await response.json().catch(()=>({}));if(!response.ok||!result.ok)throw new Error(result.error||'Could not delete character.');savedCharacters=savedCharacters.filter(c=>c.id!==item.id);if(previewedCharacter?.id===item.id){previewedCharacter=approvedCharacter||null;if(approvedCharacter)await renderApprovedCharacter(approvedCharacter);else{const pane=root.querySelector('[data-character-approved]');if(pane)pane.innerHTML='';}}modal.remove();renderSavedCharacterGallery();const ok=await persistVideoProject();if(!ok)characterStatus('Character deleted, but project progress could not be saved.','error');}catch(error){showError(String(error?.message||error));modalAction.disabled=false;}})();return;}
      }
      const historyPreview=event.target.closest('[data-character-history-preview]');if(historyPreview){const item=savedCharacters.find(character=>character.id===historyPreview.dataset.characterHistoryPreview);if(item)previewSavedCharacter(item);return;}
      const historyNav=event.target.closest('[data-character-history-prev],[data-character-history-next]');if(historyNav){const list=root.querySelector('[data-character-history-list]');if(list){const distance=Math.max(220,list.clientWidth*.8);list.scrollBy({left:(historyNav.hasAttribute('data-character-history-prev')?-1:1)*distance,behavior:'smooth'});setTimeout(renderSavedCharacterGallery,350);}return;}
      const activatePreview=event.target.closest('[data-character-preview-activate]');if(activatePreview){(async()=>{activatePreview.disabled=true;const status=root.querySelector('[data-character-activation-status]');if(status){status.hidden=false;status.textContent='Activating character…';status.className='sv-status';}try{const response=await fetch('/api/video/characters/select',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({projectId,characterId:previewedCharacter?.id})});const result=await response.json().catch(()=>({}));if(!response.ok||!result.ok)throw new Error(result.error||'Could not activate saved character.');savedCharacters=[...savedCharacters.filter(item=>item.id!==result.character.id),{...savedCharacters.find(item=>item.id===result.character.id),...result.character}];await renderApprovedCharacter(result.character);const ok=await persistVideoProject();if(!ok)throw new Error('Character activated, but project progress could not be saved.');const updatedStatus=root.querySelector('[data-character-activation-status]');if(updatedStatus){updatedStatus.hidden=false;updatedStatus.textContent='Saved character is now active.';updatedStatus.className='sv-status success';}const activeButton=root.querySelector('[data-character-preview-activate]');if(activeButton)activeButton.disabled=true;}catch(error){const updatedStatus=root.querySelector('[data-character-activation-status]');if(updatedStatus){updatedStatus.hidden=false;updatedStatus.textContent=String(error?.message||error).slice(0,300);updatedStatus.className='sv-status error';}}finally{const button=root.querySelector('[data-character-preview-activate]');if(button&&!(approvedCharacter&&previewedCharacter&&approvedCharacter.id===previewedCharacter.id))button.disabled=false;renderSavedCharacterGallery();}})();return;}
      const characterGenerate=event.target.closest('[data-character-generate]');if(characterGenerate){generateCharacterRound(characterGenerate);return;}
      const characterRotate=event.target.closest('[data-character-rotate]');if(characterRotate){generateCharacterRound(characterRotate);return;}
      const characterApprove=event.target.closest('[data-character-approve]');if(characterApprove){approveCharacter(characterApprove);return;}
      const envBeatAnalyse=event.target.closest('[data-environment-beat-analyse]');if(envBeatAnalyse){analyseVisualBeats(envBeatAnalyse);return;}
      const envBeatApprove=event.target.closest('[data-environment-beat-approve]');if(envBeatApprove){approveVisualBeatAnalysis(envBeatApprove);return;}
      const envBeatSelect=event.target.closest('[data-environment-beat-select]');
      if(envBeatSelect){const scene=root.querySelector('[data-environment-scene]')?.value||'';selectedBeatByScene.set(scene,Number(envBeatSelect.dataset.environmentBeatSelect)||0);const sceneInfo=getEnvironmentSceneList().find(item=>item.title===scene);if(sceneInfo)renderEnvironmentBeats(sceneInfo);return;}
      const envSceneSelect=event.target.closest('[data-environment-scene-select]');if(envSceneSelect){const select=root.querySelector('[data-environment-scene]');if(select){select.value=envSceneSelect.dataset.environmentSceneSelect;const field=root.querySelector('[data-environment-description]');if(field){field.value='';delete field.dataset.userEdited;}renderEnvironmentSceneRail();renderSavedEnvironments(savedEnvironments); }return;}
      const envAssign=event.target.closest('[data-environment-assign]');if(envAssign){(async()=>{const item=savedEnvironments.find(environment=>environment.id===envAssign.dataset.environmentAssign);if(!item)return;const scope=String(root.querySelector('[data-environment-scene]')?.value||'all');const count=assignEnvironmentToScope(item,scope);try{if(!await persistVideoProject({currentStage:2,approvedStages:workflowApproved}))throw new Error('Could not save environment assignments.');await renderSavedEnvironments(savedEnvironments);environmentStatus('Environment assigned to '+count+' scene'+(count===1?'':'s')+' and saved.','success');}catch(error){environmentStatus(error.message||'Could not save environment assignments.','error');}})();return;}
      const envGenerate=event.target.closest('[data-environment-generate]');if(envGenerate){generateEnvironment(envGenerate);return;}
      const environmentStageApprove=event.target.closest('[data-environment-stage-approve]');if(environmentStageApprove){(async()=>{environmentStageApprove.disabled=true;const old=environmentStageApprove.textContent;environmentStageApprove.textContent='Saving…';try{const scenes=visualBeatAnalysis?.scenes||[],allReady=scenes.length>0&&scenes.every(scene=>(scene.beats||[]).length>0&&scene.beats.every(beat=>beat.artworkStatus==='complete'||savedEnvironments.some(item=>item.beatId===beat.id&&item.analysisId===visualBeatAnalysis.analysisId)));const artworkApproved=Boolean(visualBeatAnalysis?.artworkApprovedAt)&&visualBeatAnalysis.artworkApprovedSignature===visualBeatAnalysis.analysisId;if(!allReady||!artworkApproved)throw new Error('Complete and approve the current artwork version before approving the Environments stage.');projectReviewed.environment=true;const approved=[...new Set([...workflowApproved,3])].sort((a,b)=>a-b);const ok=await persistVideoProject({currentStage:4,approvedStages:approved});if(!ok)throw new Error('Could not save Environments stage approval. Please retry.');workflowApproved=approved;const state=root.querySelector('[data-accordion-state="environment"]');if(state){state.textContent='Environments approved';state.classList.add('complete');}goWorkflowStage(4);setStatus('Environments approved. Visual Style is now available.','success');}catch(error){environmentStatus(error.message||'Could not approve environments.','error');environmentStageApprove.disabled=false;}finally{environmentStageApprove.textContent=old;}})();return;}
      const removeReferenceButton=event.target.closest('[data-reference-remove]');if(removeReferenceButton){removeDiscoveryReference(removeReferenceButton.dataset.referenceRemove);return;}
      const headingToggle=event.target.closest('[data-video-heading-toggle]');if(headingToggle){const copy=root.querySelector('[data-video-heading-copy]'),expanded=headingToggle.getAttribute('aria-expanded')==='true';headingToggle.setAttribute('aria-expanded',String(!expanded));headingToggle.querySelector('span:first-child').textContent=expanded?'Expand':'Collapse';headingToggle.querySelector('.sv-collapse-arrow').textContent=expanded?'↓':'↑';if(copy)copy.hidden=expanded;return;}
      const projectsToggle=event.target.closest('[data-projects-toggle]');if(projectsToggle){const list=root.querySelector('[data-projects-list]'),expanded=projectsToggle.getAttribute('aria-expanded')==='true';projectsToggle.setAttribute('aria-expanded',String(!expanded));projectsToggle.querySelector('span:first-child').textContent=expanded?'Expand':'Collapse';projectsToggle.querySelector('.sv-collapse-arrow').textContent=expanded?'↓':'↑';if(list)list.hidden=expanded;const panel=root.querySelector('[data-video-projects-panel]');if(panel)panel.dataset.projectsCollapsed=String(expanded);return;}
      const saveCloseButton=event.target.closest('[data-project-save-close]');if(saveCloseButton){saveAndCloseVideoProject(saveCloseButton.dataset.projectSaveClose);return;}
      if(event.target.closest('[data-projects-refresh]')){refreshVideoProjects();return;}
      if(event.target.closest('[data-video-new]')){startNewVideoProject();return;}
      const openProjectButton=event.target.closest('[data-project-open]');if(openProjectButton){openVideoProject(openProjectButton.dataset.projectOpen);return;}
      const deleteProjectButton=event.target.closest('[data-project-delete]');if(deleteProjectButton){deleteVideoProject(deleteProjectButton.dataset.projectDelete);return;}
      const guidedStep=event.target.closest('[data-guided-stage]');
      if(guidedStep&&!guidedStep.disabled){
        const key=guidedStep.dataset.guidedStage;
        if(key==='create')goWorkflowStage(workflowCurrent===6?5:Math.min(workflowCurrent,5));
        else if(key==='produce'&&workflowApproved.includes(5))goWorkflowStage(6);
        else if(key==='finish')return;
        return;
      }
      const workflowStep=event.target.closest('[data-workflow-step]');if(workflowStep){const index=Number(workflowStep.dataset.workflowStep);if(!workflowStep.disabled)goWorkflowStage(index);return;}
      const workflowSkip=event.target.closest('[data-workflow-skip]');if(workflowSkip){approveWorkflowStage('branding',true,workflowSkip);return;}
      const sectionReview=event.target.closest('[data-section-review]');if(sectionReview){approveWorkflowStage(sectionReview.dataset.sectionReview,false,sectionReview);return;}
      const accordionToggle=event.target.closest('[data-accordion-toggle]');
      if(accordionToggle){const id=accordionToggle.dataset.accordionToggle;const body=root.querySelector('[data-accordion-body="'+id+'"]');if(body){const open=body.hidden;body.hidden=!open;accordionToggle.setAttribute('aria-expanded',String(open));const chevron=accordionToggle.querySelector('.sv-accordion-chevron');if(chevron)chevron.textContent=open?'⌃':'⌄';}return;}

      const discoveryMode=event.target.closest('[data-discovery-mode]');
      if(discoveryMode){root.querySelectorAll('[data-discovery-mode]').forEach(button=>{const active=button===discoveryMode;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});const submit=root.querySelector('[data-discovery-submit]');if(submit)submit.textContent=discoveryMode.dataset.discoveryMode==='brief'?'Review my brief →':'Shape my idea →';const intro=root.querySelector('.sv-discovery .sv-accordion-intro');if(intro)intro.innerHTML=discoveryMode.dataset.discoveryMode==='brief'?'Add the material you already have. SvaraFlow<sup>™</sup> can organise your brief, identify gaps and help turn it into a clear creative direction.':'You don\'t need a finished script or a detailed brief. Tell SvaraFlow<sup>™</sup> what you\'re trying to achieve, and we\'ll help you discover the story, format and visual direction.';scheduleProjectSave();return;}
      const refineScope=event.target.closest('[data-refine-scope]');if(refineScope){const wrap=root.querySelector('[data-refine-scene-wrap]');if(wrap)wrap.hidden=refineScope.value!=='scene';return;}
      if(event.target.closest('[data-refine-undo]')){if(!discoveryHistory.length||!discoveryConcept)return;discoveryConcept=discoveryHistory.pop();const result=root.querySelector('[data-discovery-result]');if(result)renderDiscoveryConcept(discoveryConcept,result);setStatus('Last refinement undone. Your previous concept has been restored.','success');return;}
      if(event.target.closest('[data-refine-submit]')){
        const button=event.target.closest('[data-refine-submit]'),request=(root.querySelector('[data-refine-request]')?.value||'').trim(),scope=root.querySelector('[data-refine-scope]')?.value||'whole',sceneIndex=Number(root.querySelector('[data-refine-scene]')?.value||0),result=root.querySelector('[data-discovery-result]'),status=root.querySelector('[data-refine-status]');
        if(!discoveryConcept){setStatus('Develop a concept before refining it.','error');return;}
        if(!request){const field=root.querySelector('[data-refine-request]');if(field){field.focus();field.setCustomValidity('Tell SvaraFlow what you would like to change.');field.reportValidity();field.addEventListener('input',()=>field.setCustomValidity(''),{once:true});}return;}
        if(refinementBusy)return;refinementBusy=true;button.disabled=true;button.textContent='Refining…';if(status)status.textContent='SvaraFlow is refining your concept…';setStatus('Refining the creative direction. No media is being generated.');
        try{const response=await fetch('/api/video/refine',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({request,scope,sceneIndex,concept:discoveryConcept})}),data=await response.json().catch(()=>({}));if(!response.ok)throw new Error(data.error||('Creative refinement failed ('+response.status+')'));if(!data.concept||!Array.isArray(data.concept.sceneOutline))throw new Error('SvaraFlow returned an incomplete revision. Please try again.');discoveryHistory.push(JSON.parse(JSON.stringify(discoveryConcept)));if(discoveryHistory.length>10)discoveryHistory.shift();discoveryConcept=data.concept;
          if(workflowApproved.length){workflowApproved=[];workflowCurrent=0;for(const stage of workflowStages){const state=root.querySelector('[data-accordion-state="'+stage.id+'"]');if(state){state.classList.remove('complete');state.textContent=stage.id==='story'?'Concept ready for review':'Not started';}}renderWorkflow();}
          if(result){renderDiscoveryConcept(discoveryConcept,result);scheduleProjectSave();const field=root.querySelector('[data-refine-request]');if(field)field.value='';}setStatus('Revision ready. Review it, refine again, undo, or approve when satisfied. No media credits were used.','success');}
        catch(error){if(status)status.textContent='Your current concept is unchanged. You can try again.';setStatus(String(error?.message||error),'error');}
        finally{refinementBusy=false;const current=root.querySelector('[data-refine-submit]');if(current){current.disabled=false;current.textContent='Refine concept →';}}
        return;
      }
      if(event.target.closest('[data-discovery-edit-preserve]')){
        const discoverSection=root.querySelector('[data-work-section="discover"]'),conceptSection=root.querySelector('[data-work-section="concept"]'),refineHost=root.querySelector('[data-refine-section-host]'),refineSection=refineHost?.querySelector('[data-work-section="refine"]');
        if(discoverSection){discoverSection.hidden=false;discoverSection.open=true;}
        if(conceptSection){conceptSection.open=false;conceptSection.hidden=false;}
        if(refineSection){refineSection.open=false;refineSection.hidden=false;}
        root.querySelector('[data-discovery-submit]')?.scrollIntoView({block:'nearest',behavior:'smooth'});
        return;
      }
      if(event.target.closest('[data-discovery-edit]')){
        if(root.querySelector('[data-edit-concept-confirm]'))return;
        const wrap=document.createElement('div');
        wrap.className='sv-modal-backdrop';
        wrap.innerHTML='<section class="sv-modal" role="dialog" aria-modal="true" aria-labelledby="sv-edit-confirm-title"><h3 id="sv-edit-confirm-title">Start over with your creative direction?</h3><p style="font-size:11px;line-height:1.6;color:#aebbd0">Your current creative concept, refinements and approval will be cleared. Your answers in Discover your idea will be kept so you can edit them. Do you want to continue?</p><div class="sv-modal-foot"><button class="sv-btn" type="button" data-edit-concept-cancel>Cancel</button><button class="sv-btn primary" type="button" data-edit-concept-confirm>Generate new idea</button></div></section>';
        root.appendChild(wrap);
        wrap.addEventListener('click',e=>{
          if(e.target===wrap||e.target.closest('[data-edit-concept-cancel]')){wrap.remove();return;}
          if(!e.target.closest('[data-edit-concept-confirm]'))return;
          discoveryConcept=null;
          discoveryHistory.length=0;
          workflowApproved=[];workflowCurrent=0;
          for(const stage of workflowStages){const stageState=root.querySelector('[data-accordion-state="'+stage.id+'"]');if(stageState){stageState.classList.remove('complete');stageState.textContent=stage.id==='story'?'Ready to explore':'Not started';}}
          const discoverSection=root.querySelector('[data-work-section="discover"]'),conceptSection=root.querySelector('[data-work-section="concept"]'),refineHost=root.querySelector('[data-refine-section-host]'),result=root.querySelector('[data-discovery-result]'),actions=root.querySelector('[data-discovery-actions]');
          if(discoverSection){discoverSection.hidden=false;discoverSection.open=true;}
          if(conceptSection){conceptSection.open=false;conceptSection.hidden=true;}
          if(refineHost){refineHost.querySelectorAll('[data-work-section="refine"]').forEach(section=>section.remove());refineHost.hidden=true;}
          if(result){result.hidden=true;result.innerHTML='';}
          if(actions)actions.hidden=true;
          const state=root.querySelector('[data-accordion-state="story"]');if(state)state.textContent='Ready to explore';
          wrap.remove();
          const discoverSummary=discoverSection?.querySelector('summary');
          if(discoverSummary)discoverSummary.scrollIntoView({block:'start',behavior:'smooth'});
          renderWorkflow();scheduleProjectSave();
          setStatus('Creative direction cleared. Your discovery answers are ready to edit.');
        });
        return;
      }
      if(event.target.closest('[data-discovery-submit]')){
        const button=event.target.closest('[data-discovery-submit]');
        const idea=(root.querySelector('[data-discovery-field="idea"]')?.value||'').trim();
        const url=(root.querySelector('[data-discovery-field="url"]')?.value||'').trim();
        const audience=root.querySelector('[data-discovery-field="audience"]')?.value||'';
        const goal=root.querySelector('[data-discovery-field="goal"]')?.value||'';
        const files=root.querySelector('[data-discovery-files]')?.files||[];
        const mode=root.querySelector('[data-discovery-mode].active')?.dataset.discoveryMode||'discover';
        if(!idea&&!url&&!files.length){const field=root.querySelector('[data-discovery-field="idea"]');if(field){field.focus();field.setCustomValidity('Tell us a little about the video you want to make, or add a link or reference file.');field.reportValidity();field.addEventListener('input',()=>field.setCustomValidity(''),{once:true});}return;}
        if(!idea&&!url){setStatus('Reference files are selected, but file analysis is not connected yet. Add a short description to start discovery.','error');return;}
        const result=root.querySelector('[data-discovery-result]');const actions=root.querySelector('[data-discovery-actions]');
        if(discoveryConcept){discoveryConcept=null;}
        if(result){result.hidden=false;result.innerHTML='<h3>Developing your concept…</h3><p>SvaraFlow is analysing your idea and building a structured creative direction and scene outline. This can take a few moments.</p>';}
        if(actions)actions.hidden=true;
        if(button){button.disabled=true;button.textContent='Developing concept…';}
        setStatus('SvaraFlow is developing your concept with OpenAI…');
        try{
          const response=await fetch('/api/video/discovery',{method:'POST',credentials:'same-origin',headers:{'content-type':'application/json'},body:JSON.stringify({idea,url,audience,goal,mode})});
          const data=await response.json().catch(()=>({}));
          if(!response.ok)throw new Error(data.error||('Creative Discovery failed ('+response.status+')'));
          if(!data.concept||!Array.isArray(data.concept.sceneOutline))throw new Error('The discovery service returned an incomplete concept. Please try again.');
          discoveryConcept=data.concept;
          const c=discoveryConcept;
          renderDiscoveryConcept(c,result);
          scheduleProjectSave();
          result.scrollIntoView({block:'nearest',behavior:'smooth'});
          setStatus('Concept ready for your review. Nothing advances until you approve it.','success');
        }catch(error){
          if(result){result.hidden=false;result.innerHTML='<h3>Discovery could not be completed</h3><p>'+esc(String(error?.message||error))+'</p><p>You can edit your answers and try again.</p>';}
          setStatus(String(error?.message||error),'error');
        }finally{
          if(button){button.disabled=false;button.innerHTML=(mode==='brief'?'Review my brief':'Shape my idea')+' <span aria-hidden="true">→</span>';}
        }
        return;
      }
      const approveConceptButton=event.target.closest('[data-discovery-approve]');
      if(approveConceptButton){
        if(!discoveryConcept){setStatus('Develop a concept before approving it.','error');return;}
        const c=discoveryConcept;
        scenes=c.sceneOutline.map((scene,index)=>({
          id:'scene-'+Date.now()+'-'+index,
          title:'Scene '+(index+1)+' — '+String(scene.title||'Untitled scene'),
          description:String(scene.purpose||scene.visualDescription||''),
          duration:Math.min(30,Math.max(2,Number(scene.durationSeconds)||5)),
          ratio:'1280:720',
          status:'Baseline needed',
          image:'',
          video:'',
          imageFile:null,
          prompt:[scene.visualDescription,scene.cameraDirection,scene.narration?'Narration: '+scene.narration:'', 'Visual style: '+c.visualStyle, 'Tone: '+c.tone].filter(Boolean).join('\n')
        }));
        selectedId=scenes[0]?.id||null;
        const storyboard=root.querySelector('[data-accordion-body="storyboard"]');
        const storyboardHead=root.querySelector('[data-accordion-toggle="storyboard"]');
        if(storyboard){storyboard.hidden=true;if(storyboardHead)storyboardHead.setAttribute('aria-expanded','false');const chev=storyboardHead?.querySelector('.sv-accordion-chevron');if(chev)chev.textContent='⌄';}
        const state=root.querySelector('[data-accordion-state="storyboard"]');if(state)state.textContent=scenes.length+' scenes · concept approved';
        renderScenes();renderSettings();renderPreview();
        await approveWorkflowStage('story',false,approveConceptButton);
        if(workflowApproved.includes(0))setStatus('Concept saved and approved. '+scenes.length+' editable storyboard scenes created. No media generated.','success');
        return;
      }
      const fileInput=event.target.closest('[data-discovery-files]');
      if(fileInput){const label=root.querySelector('[data-discovery-file-names]');if(label)label.textContent=fileInput.files.length?Array.from(fileInput.files).map(file=>file.name).join(', '):'No files selected';return;}
      const reviewButton=event.target.closest('[data-section-review]');
      if(reviewButton){const id=reviewButton.dataset.sectionReview;projectReviewed[id]=!projectReviewed[id];const state=root.querySelector('[data-accordion-state="'+id+'"]');if(state){state.textContent=projectReviewed[id]?'Reviewed':'In progress';state.classList.toggle('complete',projectReviewed[id]);}reviewButton.textContent=projectReviewed[id]?'Mark incomplete':'Mark reviewed';return;}
      const modeButton=event.target.closest('[data-mode]');if(modeButton){mode=modeButton.dataset.mode;root.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b===modeButton));setStatus(mode==='director'?'Director mode: approve each scene before generation.':mode==='hybrid'?'Hybrid mode: review key decisions and let SvaraFlow assist.':'Automatic mode selected. Automated orchestration is a planned feature.');return;}
      const tabButton=event.target.closest('[data-tab]');if(tabButton){tab=tabButton.dataset.tab;renderTabs();renderSettings();return;}
      const sceneAction=event.target.closest('[data-scene-action]');if(sceneAction){event.stopPropagation();const s=scenes.find(x=>x.id===sceneAction.dataset.id);if(!s)return;const action=sceneAction.dataset.sceneAction;if(action==='generate'){selectScene(s.id);generate(s);}else if(action==='preview'){selectScene(s.id);renderPreview();if(s.video){preview.innerHTML='<video controls autoplay playsinline src="'+esc(s.video)+'"></video>';}}else if(action==='edit'){selectScene(s.id);tab='settings';renderTabs();renderSettings();}else if(action==='image'){selectScene(s.id);chooseImage();}else if(action==='motion'){selectScene(s.id);tab='prompt';renderTabs();renderSettings();}else if(action==='voice'){selectScene(s.id);tab='voice';renderTabs();renderSettings();loadVideoVoices(s);}else if(action==='music'||action==='sound'){selectScene(s.id);showPlaceholder(action);}else if(action==='duplicate'){const copy={...s,id:'scene-'+Date.now(),title:s.title+' (Copy)',image:s.image,video:'',status:s.imageFile?'Ready to generate':'Baseline needed'};scenes.splice(scenes.indexOf(s)+1,0,copy);selectScene(copy.id);scheduleProjectSave();setStatus('Scene duplicated. Review its prompt and image before generating.');}else if(action==='delete'){scenes=scenes.filter(x=>x.id!==s.id);selectedId=scenes[0]?.id||null;renderScenes();renderSettings();renderPreview();scheduleProjectSave();setStatus('Scene removed from this saved storyboard.');}return;}
      const settingsAction=event.target.closest('[data-settings-action]');if(settingsAction){if(settingsAction.dataset.settingsAction==='image')chooseImage();else if(settingsAction.dataset.settingsAction==='voice'){tab='voice';renderTabs();renderSettings();loadVideoVoices(selected());}else showPlaceholder(settingsAction.dataset.settingsAction);return;}
      if(event.target.closest('[data-generate-voiceover]')){event.preventDefault();generateSceneVoiceover();return;}
      const action=event.target.closest('[data-action]')?.dataset.action;if(action==='add'){addScene();scheduleProjectSave();return;}if(action==='reorder'){reorder=!reorder;setStatus(reorder?'Reorder mode: use the scene cards’ move controls in the next phase.':'Reorder mode closed.');return;}if(action==='save'){setStatus('Save Project is a placeholder in this UI milestone. Persistent project storage is planned.');return;}if(action==='project-menu'){openProjectMenu();return;}if(action==='generate-all'){setStatus('Generate All is reserved for a later phase. Generate scenes individually for now; each request can consume Runway credits.');return;}
      const card=event.target.closest('[data-scene]');if(card)selectScene(card.dataset.scene);
    });
    root.addEventListener('change',event=>{
      if(event.target.matches('[data-discovery-files]')){const label=root.querySelector('[data-discovery-file-names]');if(label)label.textContent=event.target.files.length?Array.from(event.target.files).map(file=>file.name).join(', '):'No new files selected';if(event.target.files.length)uploadDiscoveryReferences(Array.from(event.target.files));return;}
      const bind=event.target.dataset.bind;if(bind){const s=selected();s[bind]=bind==='duration'?Number(event.target.value):event.target.value;if(bind==='status')renderScenes();if(bind==='title'||bind==='description'||bind==='duration'||bind==='ratio')renderScenes();renderPreview();scheduleProjectSave();return;}
      if(event.target.matches('[data-image-input]')){const file=event.target.files&&event.target.files[0];if(file){const s=selected();s.imageFile=file;s.image=URL.createObjectURL(file);s.status='Ready to generate';renderScenes();renderSettings();renderPreview();}}
    });
    root.addEventListener('change',event=>{
      if(event.target.matches('[data-environment-scene]')){const field=root.querySelector('[data-environment-description]');if(field){field.value='';delete field.dataset.userEdited;}renderEnvironmentSceneRail();renderSavedEnvironments(savedEnvironments);return;}
      const brandInput=event.target.closest('[data-brand-upload]');
      if(brandInput){
        const kind=brandInput.dataset.brandUpload,file=brandInput.files&&brandInput.files[0];
        if(!file)return;
        brandFiles[kind]=file;
        const label=root.querySelector('[data-brand-file="'+kind+'"]'),thumb=root.querySelector('[data-brand-thumb="'+kind+'"]'),img=thumb?.querySelector('img'),remove=root.querySelector('[data-brand-remove="'+kind+'"]'),state=root.querySelector('[data-accordion-state="branding"]');
        if(label)label.textContent=file.name;
        if(state){state.textContent='Assets added';state.classList.add('complete');}
        if(file.type.startsWith('image/')&&img&&thumb){
          if(img.dataset.objectUrl)URL.revokeObjectURL(img.dataset.objectUrl);
          img.dataset.objectUrl=URL.createObjectURL(file);
          img.onload=()=>{fitBrandThumbnail(img,thumb);img.hidden=false;thumb.classList.add('has-image');if(remove)remove.hidden=false;};
          img.onerror=()=>{img.hidden=true;thumb.classList.remove('has-image');if(remove)remove.hidden=true;setStatus('This image could not be previewed. Please try another file.','error');};
          img.hidden=true;img.src=img.dataset.objectUrl;
          (async()=>{
            const saved=await persistVideoProject();
            if(!saved)throw new Error('Save the project before uploading a Brand Kit asset.');
            const form=new FormData();form.append('file',file);
            const response=await fetch('/api/video/projects/'+encodeURIComponent(projectId)+'/brand-assets/'+kind,{method:'POST',credentials:'same-origin',body:form});
            const result=await response.json().catch(()=>({}));
            if(!response.ok||!result.ok)throw new Error(result.error||'Brand asset upload failed.');
            brandAssets[kind]=result.asset;
            setStatus('Brand asset saved to your profile.','success');
            await persistVideoProject();
          })().catch(error=>setStatus(String(error?.message||'Brand asset upload failed.'),'error'));
        }
        scheduleProjectSave();
        return;
      }
    });
    root.addEventListener('input',event=>{
      if(event.target.matches('[data-environment-description]')){event.target.dataset.userEdited='true';return;}
      if(event.target.matches('[data-project-field]')){if(visualBeatAnalysis?.approvedAt&&visualBeatAnalysis.approvedSignature!==getVisualBeatSourceSignature()){visualBeatAnalysis={...visualBeatAnalysis,approvedAt:null,approvedSignature:null};renderVisualBeatApproval();environmentStatus('Brand or visual settings changed. Please review and approve the scene analysis again.','');scheduleProjectSave();}return;}
      if(!event.target.matches('[data-character-name],[data-character-description],[data-character-notes]'))return;
      if(!characterDirectionApproved)return;
      characterDirectionApproved=false;
      characterCandidates=[];selectedCharacterCandidate=-1;
      const directionState=root.querySelector('[data-character-direction-state]'),castingState=root.querySelector('[data-character-casting-state]'),casting=root.querySelector('[data-character-casting]'),generate=root.querySelector('[data-character-generate]');
      if(generate){generate.hidden=false;generate.textContent='Approve revised direction & generate 3 concepts →';}
      if(directionState){directionState.textContent='Revised · approval needed';directionState.classList.remove('complete');}
      if(castingState){castingState.textContent='Direction changed';castingState.classList.remove('complete');}
      if(casting)casting.hidden=true;
      renderCharacterCandidates();
      characterStatus('Your direction changed. Approve it again to generate a fresh casting round.','');
    });
    root.addEventListener('click',event=>{
      const zoomButton=event.target.closest('[data-artwork-zoom-button]');
      const zoomGlyph=event.target.closest('.sv-artwork-zoom-glyph');
      const zoomImage=event.target.closest('[data-artwork-zoom]');
      if(zoomButton||zoomGlyph||zoomImage){const image=zoomImage||zoomButton?.parentElement?.querySelector('[data-artwork-zoom]')||zoomGlyph?.parentElement?.querySelector('[data-artwork-zoom]');if(image){event.preventDefault();event.stopPropagation();const card=image.closest('[data-environment-beat-select]');const sceneIndex=getEnvironmentSceneList().findIndex(scene=>scene.title===root.querySelector('[data-environment-scene]')?.value);let assetId='';if(card){const beat=(visualBeatAnalysis?.scenes?.[sceneIndex]?.beats||[])[Number(card.dataset.environmentBeatSelect)];assetId=savedEnvironments.find(item=>item.beatId===beat?.id&&item.analysisSignature===visualBeatAnalysis?.sourceSignature)?.id||'';}else{const scene=getEnvironmentSceneList()[sceneIndex];assetId=savedEnvironments.filter(item=>item.scene===scene?.title&&!item.beatId).slice(-1)[0]?.id||'';}openArtworkLightbox(assetId,card?'beat':'scene');}return;}
      const remove=event.target.closest('[data-brand-remove]');
      if(!remove)return;
      event.preventDefault();event.stopPropagation();
      const kind=remove.dataset.brandRemove,input=root.querySelector('[data-brand-upload="'+kind+'"]'),thumb=root.querySelector('[data-brand-thumb="'+kind+'"]'),img=thumb?.querySelector('img'),label=root.querySelector('[data-brand-file="'+kind+'"]');
      if(input)input.value='';
      brandFiles[kind]=null;
      fetch('/api/video/projects/'+encodeURIComponent(projectId)+'/brand-assets/'+kind,{method:'DELETE',credentials:'same-origin'}).then(async response=>{if(!response.ok){const result=await response.json().catch(()=>({}));if(response.status!==404){setStatus(result.error||'Could not remove the saved brand asset.','error');return;}}delete brandAssets[kind];await persistVideoProject();}).catch(()=>setStatus('Could not remove the saved brand asset.','error'));
      if(img){if(img.dataset.objectUrl)URL.revokeObjectURL(img.dataset.objectUrl);img.removeAttribute('src');delete img.dataset.objectUrl;img.onload=null;img.onerror=null;img.style.removeProperty('width');img.style.removeProperty('height');img.style.removeProperty('max-width');img.style.removeProperty('max-height');img.style.removeProperty('object-fit');img.hidden=true;}
      if(thumb)thumb.classList.remove('has-image');
      remove.hidden=true;
      if(label)label.textContent=kind==='logo'?'No logo uploaded · click to choose':'No imagery selected · click to choose';
      const state=root.querySelector('[data-accordion-state="branding"]');
      if(state){const hasLogo=!!brandFiles.logo,hasReference=!!brandFiles.reference;state.textContent=hasLogo||hasReference?'Assets added':'Not started';state.classList.toggle('complete',hasLogo||hasReference);}
      scheduleProjectSave();
    });
    root.addEventListener('keydown',event=>{if((event.key==='Enter'||event.key===' ')&&event.target.matches('[data-scene]')){event.preventDefault();selectScene(event.target.dataset.scene);}});

    if(!document.querySelector('#svVideoPersistenceStyles')){const persistenceStyle=document.createElement('style');persistenceStyle.id='svVideoPersistenceStyles';persistenceStyle.textContent='.sv-workflow-quote{margin:0;padding:0 18px 13px 62px;color:#8ea9cb;font-size:11px;font-style:italic;line-height:1.5;letter-spacing:.01em}.sv-workflow-quote[hidden]{display:none}@media(max-width:600px){.sv-workflow-quote{padding-left:18px}}';document.head.appendChild(persistenceStyle);}
    root.addEventListener('input',event=>{if(projectLoading||event.target.matches('input[type=file]'))return;if(event.target.closest('[data-accordion]')||event.target.matches('[data-discovery-field]'))scheduleProjectSave();});
    root.addEventListener('change',event=>{if(projectLoading||event.target.matches('input[type=file]'))return;if(event.target.closest('[data-accordion]')||event.target.matches('[data-discovery-field]'))scheduleProjectSave();});
    renderScenes();renderSettings();renderPreview();resetWorkflowTimeline();renderWorkflow();
    root.querySelectorAll('[data-accordion]').forEach(panel=>{panel.hidden=true;});
    root.querySelectorAll('[data-accordion-body]').forEach(body=>{body.hidden=true;});
    root.querySelectorAll('[data-accordion-toggle]').forEach(toggle=>toggle.setAttribute('aria-expanded','false'));
    root.dataset.videoWorkspaceInitialized='1';
    refreshVideoProjects();
  }
  window.SvaraVideoWorkspace={render};
})();