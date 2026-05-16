function startLesson() {
  document.getElementById('hero').style.display = 'none';
  document.getElementById('lesson').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}