---
name: gerador-pingo
description: Produz vídeos verticais 3D do Pingo em português brasileiro. Use para adaptar roteiros, dividir em planos, animar o mascote, montar cenários, revisar câmera e expressão, sincronizar áudio e exportar MP4 com Three.js, Chromium e FFmpeg.
---

# Gerador Pingo

Trabalhe em português brasileiro. O episódio 05 é uma referência aprovada. Preserve os originais. Crie uma pasta independente por episódio ou revisão. Resolva os caminhos abaixo a partir da pasta desta skill.

## Escolha o caminho de produção

- Para esboço, atuação em fundo liso ou teste de câmera, use o gerador de planos em `scripts/pingo.py`. Ele inclui o Three.js local. Leia `references/uso.md` para os controles.
- Para uma história com ambiente, veículos, colisões ou partículas, adapte a cópia de `references/episodio05.js`. Consulte `references/direcao.md` e `assets/episodio/Leia-me.txt`. O arquivo de exemplo tem cenas e tempos próprios. Programe as ações da nova história e substitua todos os textos e a linha do tempo específicos do episódio 05.
- Se a biblioteca completa estiver disponível, consulte os PDFs originais em `../Estudos`, o conceito em `../Personagem/Referencia.png` e a montagem em `../Episodio-05/Filmes/Pingo.mp4`. As transcrições em references funcionam sem a biblioteca externa.

## Produção

1. Identifique roteiro, público, duração, formato e pontos de revisão pedidos. Use o último pedido do usuário para resolver divergências. Como padrão aprovado, use 9:16, 720 × 1280 e 24 fps. O material de estudo foi produzido a 30 fps. Converta os tempos em segundos antes de recalcular os quadros.
2. Para cada plano, registre quadro inicial e final inclusivos, ação, direção do olhar, câmera, luz, fala e efeito. Calcule o início seguinte com o fim anterior mais um. Ajuste a duração ao novo roteiro.
3. Prepare o projeto e a primeira composição. Confira em 9:16, inclusive a margem do pixel, as mãos e a leitura dos olhos. Mostre o primeiro quadro antes da renderização longa. Se o usuário pedir aprovação em algum ponto, respeite a pausa solicitada.
4. Anime corpo, rosto, câmera e cenário com controles separados. Verifique apoio dos pés, antecipação, trajetória, contato e reação. Use `assets/Estudio.html` para explorar movimentos e expressões. A biblioteca GLB usa ciclos locais.
5. Para uma nova narração, use a voz Nikolas - Animation - Narrative do ElevenLabs, em pt-BR, como referência aprovada quando o usuário desejar o mesmo padrão. Consulte a conta conectada para confirmar disponibilidade. Verifique a autorização para uso de créditos. A amostra `assets/Nikolas-1.mp3` é referência de interpretação. Evite duplicar gerações ou clonar a voz. Se houver pedido de aprovação prévia de voz, envie a amostra primeiro. Ajuste o tempo pelas palavras efetivamente faladas e mantenha narração e efeitos separados.
6. Exporte e confira duração, total de quadros, resolução, áudio e legenda. Revise transições e o corte final. Identifique limitações concretas como boca animada sem sincronização por fonema. Entregue links para o vídeo e as fontes, com versões limpas quando solicitadas.

## Comandos rápidos

Execute a partir desta pasta, escolhendo um destino novo e gravável.

```bash
python scripts/pingo.py novo /tmp/meu-episodio
# Adapte o arquivo planos.json antes de renderizar.
python scripts/pingo.py mapa /tmp/meu-episodio
python scripts/pingo.py previa /tmp/meu-episodio --saida previa
python scripts/pingo.py filme /tmp/meu-episodio --saida corte-01
```
