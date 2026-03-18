import { HistoryIcon, HouseIcon, MoonIcon, SettingsIcon, SunIcon } from "lucide-react";
import styles from "./styles.module.css";
import { useEffect, useState } from "react";
import { RouterLink } from "../RouterLink";

type AvailableThemes = "light" | "dark";

export function Menu() {
  const [theme, setTheme] = useState<AvailableThemes>(() => {
    const storedTheme = localStorage.getItem("theme") as AvailableThemes || 'dark';
    return storedTheme; // Retorna o tema armazenado ou "dark" como padrão
  });

  // Mapeamento dos ícones para cada tema
  const nextThemeIcon = {
    dark: <SunIcon />,
    light: <MoonIcon />
  }

  function handleThemeChange( // Funcao para o click do botão de alternar tema
    event: React.MouseEvent<HTMLAnchorElement, MouseEvent>
  ) {
    event.preventDefault(); // Evita que o link seja seguido, já que estamos usando um <a> para o botão

    setTheme(prevTheme => { // Alterna o tema
      const nextTheme = prevTheme === "dark" ? "light" : "dark";
      return nextTheme;
    })
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);  // É chamado toda vez que o valor de "theme" for alterado; Perceba que informamos o 'theme' como dependência do useEffect, para que ele seja executado toda vez que o tema for alterado

  return (
    <nav className={styles.menu}>
      <RouterLink
        href="/"
        className={styles.menuLink}
        aria-label="Ir para a home"
        title="Ir para a home"
      >
        <HouseIcon />
      </RouterLink>
      <RouterLink
        href="/history"
        className={styles.menuLink}
        aria-label="Ver histórico"
        title="Ver histórico"
      >
        <HistoryIcon />
      </RouterLink>
      <RouterLink
        href="/settings"
        className={styles.menuLink}
        aria-label="Configurações"
        title="Configurações"
      >
        <SettingsIcon />
      </RouterLink>
      <a
        href="#"
        className={styles.menuLink}
        aria-label="Alternar tema"
        title="Alternar tema"
        onClick={handleThemeChange}
      >
        {nextThemeIcon[theme]}
      </a>
    </nav>
  );
}
