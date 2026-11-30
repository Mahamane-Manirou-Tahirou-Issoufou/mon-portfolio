let minuteurRepos;

function reinitialiserMinuteurRepos() {
  document.body.classList.remove("mode-ecran-repos");

  clearTimeout(minuteurRepos);

  minuteurRepos = setTimeout(() => {
    document.body.classList.add("mode-ecran-repos");
  }, 2 * 60 * 1000);
}

window.addEventListener("scroll", reinitialiserMinuteurRepos);
window.addEventListener("wheel", reinitialiserMinuteurRepos);
window.addEventListener("touchmove", reinitialiserMinuteurRepos);

reinitialiserMinuteurRepos();