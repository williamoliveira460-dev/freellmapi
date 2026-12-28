# Modelo de planos

Requer Python 3, Playwright, Chromium com WebGL e FFmpeg com libx264. Para legendas, use libass e DejaVu Sans. Em Linux com FFmpeg instalado, prepare Python com `python -m pip install playwright` e, se não houver chromium no PATH, `python -m playwright install chromium`. O modelo inclui Three.js 0.160.0. O exemplo avançado também requer npm.

O comando novo cria uma cópia local com planos.json, ator.js, HTML e Three.js. Escolha uma pasta que ainda não exista. O comando mapa valida a duração e imprime os intervalos. O comando previa aceita `--quadros 0 24 71` ou usa o início de cada plano. O comando filme cria os JPEGs numerados e Pingo.mp4. Cada saída usa um novo diretório. A atuação reinicia em cada corte. Para continuidade exata, edite ator.js ou use a cena avançada.

Use as grafias abaixo no JSON. O exemplo completo está em assets/modelo/planos.json.

- **movimento** — Respirar, Flutuar, Andar, Correr, Saltar, Acenar, Apontar, Digitar, Desviar.
- **expressao** — Curioso, Feliz, Surpreso, Bravo, Triste, Assustado, Piscando, Falando.
- **camera** — Corpo inteiro, Plano médio, Rosto, Olhos, Perfil, Contra-plongée, Órbita 120°, Abertura 3 s.
- **quadros** — inteiro positivo. **fps** é global. A duração de cada plano é quadros dividido por fps.
- **fundo** — cor hexadecimal. **zoom** multiplica a distância, por exemplo 1.15 abre o plano. **angulo** gira a câmera em graus.
- **controles** — objeto com valores de −100 a 100. Use x, y, neck, tilt e os nomes Ombro, Cotovelo, Pulso, Quadril, Joelho ou Tornozelo acrescidos de D ou E. A lateralidade é a do personagem. Exemplo: `{"OmbroD":18,"PulsoE":-22,"neck":10}`.

Se Mix.wav e Pingo.ass estiverem junto de planos.json, filme inclui esses arquivos automaticamente. Confira os tempos. O áudio recebe silêncio no fim se estiver curto. Para versões sem esses recursos, use outra cópia do projeto sem as faixas opcionais.

Para reconstruir o exemplo avançado, copie assets/episodio para uma pasta nova e adicione references/episodio05.js com o nome film.js. Abra o Leia-me.txt. A biblioteca completa já contém a pasta Episodio-05/Projeto montada com áudio e legendas.
