const title = document.getElementById('brand');


const addEffect = (effect) => {
  title.className = effect
}

const removeEffect = () => {
    title.className = ""
}