<img align="center" src="assets/images/readme_banner.png" style="width: 100%; height: auto;" />
<h1 align="center">🎬 ASCII Video Converter 💻</h1>

> Um conversor de vídeo para ASCII otimizado que utiliza **Web Workers + WebAssembly** para processamento paralelo em tempo real, permitindo conversão de vídeos MP4/WebM para arte ASCII com alta performance.

<span align="center">

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![Web Workers](https://img.shields.io/badge/web_workers-%23007ACC.svg?style=for-the-badge&logo=webassembly&logoColor=white)

</span>

## 📖 Visão Geral

Este projeto inclui:

- [x] 🎥 Conversão de vídeo para ASCII em tempo real
- [x] 🔧 Controles de brilho, contraste e saturação
- [x] 🎨 Modos de renderização (fundo colorido, efeito CRT)
- [x] ⚡ Processamento paralelo com Web Workers
- [x] 📹 Gravação de vídeo ASCII
- [x] 🎯 Sistema de FPS adaptativo
- [x] 📁 Arquitetura modular e extensível

## 🚀 Funcionalidades Principais

### Conversão em Tempo Real
- Processamento de vídeos MP4/WebM para ASCII
- Ajustes dinâmicos de qualidade e performance
- Renderização otimizada com canvas

### Controles Avançados
- **Brilho, Contraste e Saturação**: Ajustes em tempo real
- **Largura ASCII**: Controle da resolução da saída (20-300 colunas)
- **Modos Visuais**: Fundo colorido e efeito CRT retro

### Sistema de Performance
- **Web Workers**: Processamento paralelo utilizando todos os cores da CPU
- **FPS Adaptativo**: Ajusta automaticamente baseado na complexidade
- **Otimizações**: Algoritmos otimizados para máximo desempenho

### Gravação e Exportação
- **Gravação de Vídeo**: Capture a saída ASCII como WebM
- **Sincronização de Áudio**: Mantém o áudio original quando disponível
- **Download Automático**: Download direto do vídeo processado

## 🛠️ Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Processamento**: Web Workers, Canvas API, MediaRecorder API
- **Performance**: RequestAnimationFrame, ImageData optimization
- **Compatibilidade**: Funciona em navegadores modernos

## 📦 Estrutura do Projeto

```bash
    ascii-video-converter/
    ├── index.html                      # Página principal
    └── assets/
        ├── images/                     # Pasta de imagens
        ├── css/
        │   ├── main.css                # Variáveis e estilos base
        │   ├── layout.css              # Layout e estrutura
        │   ├── reset.css               # reset css
        │   └── components.css          # Componentes e controles
        └── js/
            ├── main.js                 # Aplicação principal
            ├── modules/
            │   ├── FrameProcessor.js   # Processamento com Web Workers
            │   ├── Renderer.js         # Sistema de renderização
            │   └── Performance.js      # Gerenciamento de performance
            └── utils/
                └── helpers.js          # Utilitários e configurações  
```

## 🎯 Como Usar

### 1. Acesse a Aplicação
Abra o arquivo `index.html` em um navegador moderno.

### 2. Carregue um Vídeo
- Clique em "Escolher arquivo" e selecione um vídeo MP4 ou WebM
- Aguarde o carregamento do vídeo

### 3. Ajuste os Controles
- Largura: Controla a resolução ASCII (maior = mais detalhes, menor = mais performance)
- Brilho: Ajusta o brilho da conversão
- Contraste: Controla o contraste dos caracteres
- Saturação: Ajusta a intensidade das cores

### 4. Modos Especiais
- Fundo Colorido: Exibe cores de fundo atrás dos caracteres ASCII
- CRT: Aplica efeito de scanlines retro

### 5. Controles de Reprodução
- Iniciar: Inicia a conversão em tempo real
- Pause/Resume: Pausa e retoma a conversão

### 6. Gravação
- Gravar Vídeo: Inicia a gravação da saída ASCII
- Parar & Download: Finaliza a gravação e faz download do WebM
  
## ⚡ Otimizações de Performance
### Para Melhor Performance:
- Use até 150 de largura para manter 60 FPS
- Desative o "Fundo colorido" para maior velocidade
- Vídeos com resolução menor processam mais rápido

### Sistema de Workers:
- Detecta automaticamente o número de cores da CPU
- Divide o processamento entre múltiplos workers
- Atualiza contador de workers na interface

## 🔧 Configurações Técnicas
### Requisitos do Navegador
- Suporte a Web Workers
- Suporte a MediaRecorder API
- Canvas e WebGL habilitados
- JavaScript ES6+

### Formatos Suportados
- Entrada: MP4, WebM, formatos de vídeo compatíveis com HTML5
- Saída: WebM (VP9) com áudio quando disponível

### Limitações Conhecidas
- Vídeos muito grandes podem exigir mais memória
- Gravação com áudio depende da disponibilidade no navegador
- Performance varia baseado no hardware do usuário
  
## 🐛 Solução de Problemas
### Vídeo Não Carrega
- Verifique se o formato é suportado pelo navegador
- Tente vídeos com codec H.264 para melhor compatibilidade

### Performance Baixa
- Reduza a largura ASCII
- ative o modo "Fundo colorido"
- Feche outras abas do navegador

### Gravação Não Funciona
- Verifique se o navegador suporta MediaRecorder
- Tente em Chrome ou Firefox mais recentes

## 🔮 Possíveis próximas funcionalidades 
- Suporte a webcam em tempo real
- Filtros de imagem adicionais
- Exportação para GIF animado
- Mais paletas de caracteres ASCII
- Controles de cor personalizáveis
  
## Prévia
<img align="center" src="assets/images/previa.gif" style="width: 100%; height: auto;" />

## 🤝 Contribuindo
> Quer colaborar? Siga os passos:

```bash
    # Faça um fork do projeto
    git clone https://github.com/seu-usuario/ascii-video-converter.git

    # Crie uma branch para sua feature
    git checkout -b minha-nova-feature

    # Faça commit das mudanças
    git commit -m 'Adiciona nova feature incrível'

    # Push para a branch
    git push origin minha-nova-feature

    # Abra um Pull Request
```

## 📄 Diretrizes de Código
- Mantenha a arquitetura modular
- Adicione comentários para código complexo
- Teste em múltiplos navegadores
- Mantenha a performance como prioridade

## 📄 Licença
> Distribuído sob a licença MIT. Consulte o arquivo LICENSE para mais detalhes.


<section id="contato"> 
    <div align="center"> 
        <h1>💻 Contato</h1> 
        <p><blockquote>🎬 Desenvolveu algo interessante com este conversor ASCII? Tem ideias para melhorias ou encontrou algum bug? Ficarei feliz em ouvir seu feedback! Estou sempre buscando otimizar ainda mais a performance e adicionar novas funcionalidades interessantes. Vamos conversar! 🚀</blockquote></p> 
        <div>
            <a href="mailto:dantasmatheus.contato@gmail.com">
                <img src="https://skillicons.dev/icons?i=gmail" alt="Gmail" />
            </a>
            <a href="https://https://www.linkedin.com/in/downzin">
                <img src="https://skillicons.dev/icons?i=linkedin" alt="linkedin" />
            </a>
            <a href="https://www.instagram.com/downzin_" rel="nofollow">
                <img src="https://skillicons.dev/icons?i=instagram" alt="Instagram" />
            </a>
            <a href="https://discord.com/users/576935681167982595">
                <img src="https://skillicons.dev/icons?i=discord" alt="Discord" />
            </a>
        </div>
    </div> 
</section>
<p align="center">⭐ Não esqueça de dar uma estrela no repositório se você gostou do projeto!<p>
