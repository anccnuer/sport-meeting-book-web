<script>
  import holidayImg from "../assets/holiday.webp";
  import netImg from "../assets/net.webp";

  let showHoliday = $state(true);
  let showNet = $state(true);

  // 页面完全加载（window load，图片等资源全部就绪）后再显示广告
  let pageLoaded = $state(false);

  $effect(() => {
    if (document.readyState === "complete") {
      pageLoaded = true;
      return;
    }
    const onLoad = () => {
      pageLoaded = true;
    };
    window.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("load", onLoad);
    };
  });

  const HOLIDAY_URL = "https://dulu.cc.cd/";
  const NET_ALERT = "哦，燕京的网啊，那没救了";

  // 每次加载生成随机的抖动节奏，让两个窗口动起来更错落、活泼
  const holidayJitter = {
    delay: `${(Math.random() * 2).toFixed(2)}s`,
    duration: `${(2.4 + Math.random() * 1.6).toFixed(2)}s`,
  };
  const netJitter = {
    delay: `${(Math.random() * 2).toFixed(2)}s`,
    duration: `${(2.4 + Math.random() * 1.6).toFixed(2)}s`,
  };

  function openHoliday() {
    window.open(HOLIDAY_URL, "_blank", "noopener");
  }

  function openNet() {
    alert(NET_ALERT);
  }
</script>

<div class="gimmick-layer">
  <div
    class="gimmick-item"
    class:gimmick-visible={pageLoaded}
    style="transition-delay: 0s;"
  >
    {#if showHoliday}
      <div
        class="gimmick-window"
        role="presentation"
        style="animation-delay: {holidayJitter.delay}; animation-duration: {holidayJitter.duration};"
      >
        <div class="gimmick-titlebar">
          <span class="gimmick-title">性感假期，等你来休</span>
          <button
            type="button"
            class="gimmick-close"
            aria-label="关闭 holiday"
            onclick={(e) => {
              e.stopPropagation();
              showHoliday = false;
            }}
          >
            ×
          </button>
        </div>
        <button
          type="button"
          class="gimmick-content"
          onclick={openHoliday}
          aria-label="打开 holiday 链接"
        >
          <img src={holidayImg} alt="holiday" class="gimmick-img" />
        </button>
      </div>
    {/if}
  </div>

  <div
    class="gimmick-item"
    class:gimmick-visible={pageLoaded}
    style="transition-delay: 0.15s;"
  >
    {#if showNet}
      <div
        class="gimmick-window"
        role="presentation"
        style="animation-delay: {netJitter.delay}; animation-duration: {netJitter.duration};"
      >
        <div class="gimmick-titlebar">
          <span class="gimmick-title">网络卡慢，点我加速</span>
          <button
            type="button"
            class="gimmick-close"
            aria-label="关闭 net"
            onclick={(e) => {
              e.stopPropagation();
              showNet = false;
            }}
          >
            ×
          </button>
        </div>
        <button
          type="button"
          class="gimmick-content"
          onclick={openNet}
          aria-label="net"
        >
          <img src={netImg} alt="net" class="gimmick-img" />
        </button>
      </div>
    {/if}
  </div>
</div>

<style>
  .gimmick-layer {
    position: fixed;
    right: 20px;
    bottom: 20px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
    z-index: 1000;
  }

  .gimmick-item {
    opacity: 0;
    transform: translateY(16px);
    transition:
      opacity 0.6s ease-out,
      transform 0.6s ease-out;
  }

  .gimmick-item.gimmick-visible {
    opacity: 1;
    transform: translateY(0);
  }

  .gimmick-window {
    width: 220px;
    background: #ffffff;
    border: 1px solid #9db8d1;
    border-radius: 4px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    overflow: hidden;
    animation-name: gimmick-jitter;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
  }

  .gimmick-titlebar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: linear-gradient(to bottom, #e3eefb, #c8ddf2);
    font-size: 13px;
    line-height: 1;
    padding: 6px 8px 6px 10px;
    user-select: none;
  }

  .gimmick-title {
    color: #2c5f8a;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
  }

  .gimmick-close {
    border: none;
    background: transparent;
    color: #2c5f8a;
    font-size: 15px;
    line-height: 1;
    padding: 2px 6px;
    cursor: pointer;
  }

  .gimmick-close:hover {
    background: #c42b1c;
    color: #ffffff;
  }

  .gimmick-content {
    display: block;
    width: 100%;
    padding: 0;
    border: none;
    background: #ffffff;
    cursor: pointer;
  }

  .gimmick-img {
    display: block;
    width: 100%;
    height: auto;
  }

  @keyframes gimmick-jitter {
    0%,
    100% {
      transform: translate(0, 0) rotate(0deg);
    }
    25% {
      transform: translate(1px, -1px) rotate(0.3deg);
    }
    50% {
      transform: translate(-1px, 1px) rotate(-0.3deg);
    }
    75% {
      transform: translate(1px, 1px) rotate(0.2deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .gimmick-window {
      animation: none;
    }

    .gimmick-item {
      transition: none;
    }
  }
</style>
