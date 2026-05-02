// Fonction pour jouer un effet sonore
function playSound(effect) {
  const sound = new Audio(`assets/sounds/${effect}.mp3`)
  sound.play().catch((e) => console.log('Error playing sound:', e))
}

// Ajouter des effets sonores aux liens de navigation
document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault()
    playSound('click')
    const targetId = link.getAttribute('href')
    document.querySelector(targetId).scrollIntoView({
      behavior: 'smooth',
    })
  })
})

// Ajouter un effet de survol aux projets
document.querySelectorAll('.project').forEach((project) => {
  project.addEventListener('mouseenter', () => {
    project.style.transform = 'scale(1.02)'
    project.style.transition = 'transform 0.3s'
    playSound('hover')
  })
  project.addEventListener('mouseleave', () => {
    project.style.transform = 'scale(1)'
  })
})

// Ajouter une musique de fond synthwave
const backgroundMusic = new Audio('assets/sounds/background.mp3')
backgroundMusic.loop = true

// Fonction pour démarrer ou arrêter la musique
function toggleMusic() {
  const musicButton = document.createElement('button')
  musicButton.textContent = '🔊 Musique'
  musicButton.style.position = 'fixed'
  musicButton.style.bottom = '20px'
  musicButton.style.right = '20px'
  musicButton.style.padding = '10px'
  musicButton.style.backgroundColor = '#533483'
  musicButton.style.color = '#f8f8f8'
  musicButton.style.border = 'none'
  musicButton.style.borderRadius = '5px'
  musicButton.style.cursor = 'pointer'
  musicButton.style.zIndex = '1000'

  musicButton.addEventListener('click', () => {
    if (backgroundMusic.paused) {
      backgroundMusic
        .play()
        .catch((e) => console.log('Error playing music:', e))
      musicButton.textContent = '🔊 Musique'
    } else {
      backgroundMusic.pause()
      musicButton.textContent = '🔇 Musique'
    }
  })

  document.body.appendChild(musicButton)

  // Démarrer la musique automatiquement (peut être bloqué par le navigateur)
  backgroundMusic.play().catch((e) => console.log('Autoplay prevented:', e))
}

// Appeler la fonction pour ajouter le bouton de musique
toggleMusic()
