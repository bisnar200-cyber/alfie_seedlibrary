
export default {
  async fetch(request) {
    return new Response(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Pink Princess Castle</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  overflow: hidden;
  font-family: Georgia, serif;
  background: #fbe6f5;
}

.scene {
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background:
    linear-gradient(to bottom, #a9c6ff 0%, #d8c9ff 48%, #f8c9e8 100%);
}

/* SUNLIGHT */

.sun {
  position: absolute;
  top: 8%;
  right: 12%;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: #fff5d6;
  box-shadow: 0 0 60px 20px #fff1c880;
  animation: sunGlow 4s infinite alternate;
}

/* FLOATING CLOUDS */

.cloud {
  position: absolute;
  width: 170px;
  height: 55px;
  border-radius: 50px;
  background: #fff7ff;
  opacity: 0.8;
  filter: blur(1px);
}

.cloud::before,
.cloud::after {
  content: "";
  position: absolute;
  background: inherit;
  border-radius: 50%;
}

.cloud::before {
  width: 80px;
  height: 80px;
  top: -35px;
  left: 25px;
}

.cloud::after {
  width: 100px;
  height: 100px;
  top: -48px;
  right: 15px;
}

.cloud1 {
  top: 18%;
  left: -200px;
  animation: cloudMove 35s linear infinite;
}

.cloud2 {
  top: 34%;
  left: -200px;
  opacity: 0.6;
  transform: scale(0.7);
  animation: cloudMove 50s linear infinite;
  animation-delay: -15s;
}

.cloud3 {
  top: 12%;
  left: -200px;
  transform: scale(0.5);
  animation: cloudMove 60s linear infinite;
  animation-delay: -30s;
}

/* CASTLE */

.castle {
  position: absolute;
  bottom: 19%;
  left: 50%;
  transform: translateX(-50%);
  width: 390px;
  max-width: 100%;
  height: 400px;
  display: flex;
  justify-content: center;
  align-items: flex-end;
}

.castle-main {
  position: relative;
  width: 210px;
  height: 230px;
  background: #f9c5e6;
  border: 5px solid #ffe9f8;
  border-radius: 12px 12px 0 0;
  box-shadow: 0 0 25px #cf8bcf66;
}

.tower {
  position: absolute;
  bottom: 0;
  width: 85px;
  height: 300px;
  background: #f5b6dc;
  border: 5px solid #ffe9f8;
  border-radius: 12px 12px 0 0;
}

.tower.left {
  left: -85px;
  height: 310px;
}

.tower.right {
  right: -85px;
  height: 330px;
}

.tower::before {
  content: "";
  position: absolute;
  top: -70px;
  left: -9px;
  width: 90px;
  height: 90px;
  background: #d98ac5;
  clip-path: polygon(50% 0, 0 100%, 100% 100%);
}

.main-roof {
  position: absolute;
  top: -95px;
  left: -12px;
  width: 220px;
  height: 120px;
  background: #df8fc9;
  clip-path: polygon(50% 0, 0 100%, 100% 100%);
}

.window {
  position: absolute;
  width: 48px;
  height: 75px;
  top: 55px;
  background: #9c82d9;
  border: 4px solid #fff0fa;
  border-radius: 50px 50px 5px 5px;
}

.window.left {
  left: 25px;
}

.window.right {
  right: 25px;
}

.window.center {
  width: 60px;
  height: 100px;
  top: 110px;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 60px 60px 0 0;
  background: #b68ae0;
}

/* CASTLE FLAGS */

.flag {
  position: absolute;
  top: -115px;
  width: 30px;
  height: 65px;
  background: #ff9ed4;
  clip-path: polygon(0 0, 100% 0, 100% 75%, 50% 100%, 0 75%);
  animation: flagWave 2s ease-in-out infinite alternate;
}

.flag.left {
  left: 15px;
}

.flag.right {
  right: 15px;
}

/* GARDEN */

.garden {
  position: absolute;
  bottom: 0;
  height: 24%;
  width: 100%;
  background: linear-gradient(#8bc5a3, #5f9b79);
  border-top: 8px solid #c9e8a9;
}

.path {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 160px;
  height: 24%;
  background: #f5c8dc;
  clip-path: polygon(35% 0, 65% 0, 100% 100%, 0 100%);
}

.flower {
  position: absolute;
  font-size: 24px;
  animation: flowerSway 3s ease-in-out infinite alternate;
}

.f1 { bottom: 16%; left: 8%; }
.f2 { bottom: 11%; left: 23%; animation-delay: -1s; }
.f3 { bottom: 18%; right: 13%; animation-delay: -2s; }
.f4 { bottom: 10%; right: 28%; animation-delay: -1.5s; }
.f5 { bottom: 20%; left: 42%; animation-delay: -0.5s; }

/* PRINCESS */

.princess {
  position: absolute;
  bottom: 9%;
  left: 50%;
  width: min(370px, 85vw);
  transform: translateX(-50%);
  z-index: 5;
  animation: princessWalk 7s ease-in-out infinite;
}

.princess img {
  width: 100%;
  height: auto;
  display: block;
  filter: drop-shadow(0 12px 15px #76528233);
  animation: princessBounce 1.6s ease-in-out infinite;
}

/* SPARKLES */

.sparkle {
  position: absolute;
  color: white;
  font-size: 22px;
  text-shadow: 0 0 12px #fff;
  animation: sparkle 3s ease-in-out infinite;
  z-index: 4;
}

.s1 { top: 30%; left: 18%; }
.s2 { top: 50%; right: 15%; animation-delay: 1s; }
.s3 { top: 65%; left: 10%; animation-delay: 2s; }
.s4 { top: 22%; right: 30%; animation-delay: 1.5s; }
.s5 { top: 75%; right: 10%; animation-delay: 0.5s; }

/* HEARTS */

.heart {
  position: absolute;
  color: #ff9ed5;
  font-size: 22px;
  animation: heartFloat 5s linear infinite;
}

.h1 { left: 20%; bottom: 15%; }
.h2 { right: 20%; bottom: 15%; animation-delay: 2s; }
.h3 { left: 70%; bottom: 25%; animation-delay: 3s; }

/* ANIMATIONS */

@keyframes princessWalk {
  0%, 100% { transform: translateX(-50%); }
  25% { transform: translateX(calc(-50% - 25px)); }
  50% { transform: translateX(-50%); }
  75% { transform: translateX(calc(-50% + 25px)); }
}

@keyframes princessBounce {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(1deg); }
}

@keyframes cloudMove {
  from { left: -250px; }
  to { left: 120%; }
}

@keyframes sparkle {
  0%, 100% { opacity: 0.2; transform: scale(0.6) rotate(0deg); }
  50% { opacity: 1; transform: scale(1.3) rotate(45deg); }
}

@keyframes flowerSway {
  from { transform: rotate(-8deg); }
  to { transform: rotate(8deg); }
}

@keyframes heartFloat {
  0% { transform: translateY(0); opacity: 0; }
  20% { opacity: 1; }
  100% { transform: translateY(-180px); opacity: 0; }
}

@keyframes sunGlow {
  from { box-shadow: 0 0 40px 10px #fff1c866; }
  to { box-shadow: 0 0 80px 30px #fff1c899; }
}

@keyframes flagWave {
  from { transform: rotate(-5deg); }
  to { transform: rotate(5deg); }
}

/* MOBILE */

@media (max-width: 600px) {
  .castle {
    transform: translateX(-50%) scale(0.82);
    bottom: 22%;
  }

  .princess {
    width: 320px;
    bottom: 8%;
  }

  .sun {
    width: 80px;
    height: 80px;
  }
}

</style>
</head>

<body>
<div class="scene">

  <div class="sun"></div>

  <div class="cloud cloud1"></div>
  <div class="cloud cloud2"></div>
  <div class="cloud cloud3"></div>

  <div class="castle">
    <div class="tower left"></div>
    <div class="tower right"></div>

    <div class="castle-main">
      <div class="main-roof"></div>
      <div class="flag left"></div>
      <div class="flag right"></div>

      <div class="window left"></div>
      <div class="window right"></div>
      <div class="window center"></div>
    </div>
  </div>

  <div class="garden">
    <div class="path"></div>
  </div>

  <div class="flower f1">🌸</div>
  <div class="flower f2">🌷</div>
  <div class="flower f3">🌼</div>
  <div class="flower f4">🌸</div>
  <div class="flower f5">🌺</div>

  <div class="sparkle s1">✧</div>
  <div class="sparkle s2">✦</div>
  <div class="sparkle s3">✧</div>
  <div class="sparkle s4">✦</div>
  <div class="sparkle s5">✧</div>

  <div class="heart h1">♡</div>
  <div class="heart h2">♡</div>
  <div class="heart h3">♥</div>

  <div class="princess">
    <img
      src="https://raw.githubusercontent.com/bisnar200-cyber/alfie_seedlibrary/refs/heads/main/file_00000000272c820781b17a9b6abf3c36.png"
      alt="Pink princess and her white cat"
    />
  </div>

</div>
</body>
</html>`, {
      headers: {
        "content-type": "text/html;charset=UTF-8"
      }
    });
  }
};
                        
