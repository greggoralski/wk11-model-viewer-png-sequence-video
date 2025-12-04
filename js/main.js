const animatedImage = document.getElementById("animated-image");
if (animatedImage) {
  let ticking = false;
  let videoDuration = 0;

  const setVideoTimeFromScroll = () => {
    if (videoDuration === 0) {
      videoDuration = animatedImage.duration || 0;
      if (videoDuration === 0) {
        ticking = false;
        return;
      }
    }

    const scrollRange = window.innerHeight - 100 || 1;
    const progress = Math.min(1, Math.max(0, window.scrollY / scrollRange));
    const currentTime = progress * videoDuration;

    if (Math.abs(animatedImage.currentTime - currentTime) > 0.1) {
      animatedImage.currentTime = currentTime;
    }
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(setVideoTimeFromScroll);
      ticking = true;
    }
  };

  animatedImage.addEventListener("loadedmetadata", () => {
    videoDuration = animatedImage.duration;
    setVideoTimeFromScroll();
  });

  setVideoTimeFromScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

const heroModel = document.getElementById("hero-model");
if (heroModel) {
  let modelTicking = false;

  const setRotationFromScroll = () => {
    const scrollRange =
      document.body.scrollHeight - window.innerHeight || 1;
    const progress = Math.min(
      1,
      Math.max(0, window.scrollY / scrollRange)
    );
    const rotation = progress * 360;
    heroModel.cameraOrbit = `${rotation}deg auto auto`;
    modelTicking = false;
  };

  const onScroll = () => {
    if (!modelTicking) {
      window.requestAnimationFrame(setRotationFromScroll);
      modelTicking = true;
    }
  };

  heroModel.addEventListener("load", setRotationFromScroll, {
    once: true,
  });
  setRotationFromScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

