
const aliceTumbling = [
  { transform: 'rotate(0) scale(1)' },
  { transform: 'rotate(360deg) scale(0)' }
];

const aliceTiming = {
  duration: 2000,
  iterations: 1,
  fill: 'forwards'
};


const alice1 = document.querySelector("#alice1");
const alice2 = document.querySelector("#alice2");
const alice3 = document.querySelector("#alice3");


async function sequenceAliceAnimations() {
  try {
    // Wait for Alice 1 to finish spinning
    await alice1.animate(aliceTumbling, aliceTiming).finished;
    
    // Wait for Alice 2 to finish spinning
    await alice2.animate(aliceTumbling, aliceTiming).finished;
    
    // Final Alice animation
    await alice3.animate(aliceTumbling, aliceTiming).finished;
  } catch (error) {
    console.error(`Animation sequence failed: ${error}`);
  }
}


sequenceAliceAnimations();