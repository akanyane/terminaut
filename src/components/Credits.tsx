import { useEffect, useRef } from 'react'
import unkernel from 'unkernel/package.json'
import type { Lang } from '../i18n'
import { Code } from './Code'

const UNKERNEL_SOURCE = `https://github.com/pithings/unkernel/tree/v${unkernel.version}`

interface Item {
  name: string
  url: string
  text: string
  files: [label: string, href: string][]
}

const CONTENT: Record<Lang, { title: string; intro: string; items: Item[]; trademarks: string; close: string }> = {
  pt: {
    title: 'Licenças e créditos',
    intro: 'O Terminauta é um projeto independente e de código aberto. Ele não é afiliado nem endossado pelo unkernel, pelo Debian ou pela Linux Foundation.',
    items: [
      {
        name: 'Terminauta',
        url: 'https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br',
        text: 'O código está sob a licença MIT. As lições (`src/lessons/`) estão sob CC BY-SA 4.0: pode copiar, adaptar e traduzir, dando o crédito e mantendo a mesma licença.',
        files: [['Licença do código (MIT)', '/licenses/terminauta-MIT.txt'], ['Licença das lições (CC BY-SA 4.0)', '/licenses/terminauta-lessons-CC-BY-SA-4.0.txt']],
      },
      {
        name: 'unkernel',
        url: 'https://github.com/pithings/unkernel',
        text: `O Linux que roda no seu navegador, por Pooya Parsa e colaboradores. A biblioteca JavaScript está sob a licença MIT. O kernel Linux e o restante do pacote estão sob a GPL-2.0, e o código-fonte desta versão (\`${unkernel.version}\`) está disponível no link abaixo.`,
        files: [
          ['Código-fonte desta versão', UNKERNEL_SOURCE],
          ['Licença da biblioteca (MIT)', '/licenses/unkernel-sdk-MIT.txt'],
          ['Licença do kernel (GPL-2.0)', '/licenses/unkernel-kernel-GPL-2.0.txt'],
          ['Componentes de terceiros', '/licenses/unkernel-THIRD-PARTY.txt'],
        ],
      },
      {
        name: 'Debian 13',
        url: 'https://www.debian.org/',
        text: 'A máquina usa a imagem de Debian publicada pelo unkernel. Cada pacote tem a sua licença livre, que você pode ler dentro da própria máquina em `/usr/share/doc/PACOTE/copyright`. O código-fonte de todos está em sources.debian.org.',
        files: [['Código-fonte dos pacotes', 'https://sources.debian.org/']],
      },
      {
        name: 'xterm.js e React',
        url: 'https://xtermjs.org/',
        text: 'O terminal da página usa o xterm.js, e a interface usa o React. Os dois estão sob a licença MIT.',
        files: [['xterm.js', '/licenses/xterm-MIT.txt'], ['xterm addon-fit', '/licenses/xterm-addon-fit-MIT.txt'], ['React', '/licenses/react-MIT.txt']],
      },
    ],
    trademarks: 'Linux® é marca registrada de Linus Torvalds. Debian é marca registrada da Software in the Public Interest, Inc. Os nomes são usados aqui só para descrever o que a plataforma ensina.',
    close: 'Fechar',
  },
  en: {
    title: 'Licenses and credits',
    intro: 'Terminauta is an independent, open source project. It is not affiliated with or endorsed by unkernel, Debian or the Linux Foundation.',
    items: [
      {
        name: 'Terminauta',
        url: 'https://creativecommons.org/licenses/by-sa/4.0/',
        text: 'The code is under the MIT license. The lessons (`src/lessons/`) are under CC BY-SA 4.0: you may copy, adapt and translate them, giving credit and keeping the same license.',
        files: [['Code license (MIT)', '/licenses/terminauta-MIT.txt'], ['Lesson license (CC BY-SA 4.0)', '/licenses/terminauta-lessons-CC-BY-SA-4.0.txt']],
      },
      {
        name: 'unkernel',
        url: 'https://github.com/pithings/unkernel',
        text: `The Linux running in your browser, by Pooya Parsa and contributors. The JavaScript library is under the MIT license. The Linux kernel and the rest of the package are under GPL-2.0, and the source code for this version (\`${unkernel.version}\`) is available at the link below.`,
        files: [
          ['Source code for this version', UNKERNEL_SOURCE],
          ['Library license (MIT)', '/licenses/unkernel-sdk-MIT.txt'],
          ['Kernel license (GPL-2.0)', '/licenses/unkernel-kernel-GPL-2.0.txt'],
          ['Third-party components', '/licenses/unkernel-THIRD-PARTY.txt'],
        ],
      },
      {
        name: 'Debian 13',
        url: 'https://www.debian.org/',
        text: 'The machine uses the Debian image published by unkernel. Each package has its own free license, which you can read inside the machine at `/usr/share/doc/PACKAGE/copyright`. The source of every package is at sources.debian.org.',
        files: [['Package source code', 'https://sources.debian.org/']],
      },
      {
        name: 'xterm.js and React',
        url: 'https://xtermjs.org/',
        text: 'The page terminal uses xterm.js, and the interface uses React. Both are under the MIT license.',
        files: [['xterm.js', '/licenses/xterm-MIT.txt'], ['xterm addon-fit', '/licenses/xterm-addon-fit-MIT.txt'], ['React', '/licenses/react-MIT.txt']],
      },
    ],
    trademarks: 'Linux® is the registered trademark of Linus Torvalds. Debian is a registered trademark of Software in the Public Interest, Inc. The names are used here only to describe what the platform teaches.',
    close: 'Close',
  },
}

export function Credits({ lang, onClose }: { lang: Lang; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const c = CONTENT[lang]

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog ref={ref} className="credits" onClose={onClose} aria-labelledby="credits-title">
      <h2 id="credits-title">{c.title}</h2>
      <p className="muted">{c.intro}</p>
      {c.items.map((item) => (
        <section key={item.name}>
          <h3><a href={item.url} target="_blank" rel="noreferrer">{item.name}</a></h3>
          <p><Code text={item.text} /></p>
          <ul>
            {item.files.map(([label, href]) => (
              <li key={href}><a href={href} target="_blank" rel="noreferrer">{label}</a></li>
            ))}
          </ul>
        </section>
      ))}
      <p className="muted small">{c.trademarks}</p>
      <form method="dialog"><button className="primary">{c.close}</button></form>
    </dialog>
  )
}
