# -*- coding: utf-8 -*-
"""Gera os ícones da marca "Rota das Estações" do diares.

O símbolo é uma trilha suave com três marcos e uma estrela de quatro pontas:
uma metáfora de progresso gentil, mudança e descoberta. Ele evita rostos,
mascotes e detalhes frágeis para continuar reconhecível até no favicon de 16 px.

Executar:  python tools/gerar-icones.py
Saída:     icons/*.png  (usados pelo manifest, pelo iOS e pelo APK)
"""

import os

from PIL import Image, ImageDraw


RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAIDA = os.path.join(RAIZ, 'icons')

# Paleta calma e confiável: índigo para reflexão, teal para equilíbrio e
# um único marco âmbar para energia/avanço sem tornar o ícone estridente.
INDIGO = (78, 75, 156)       # #4E4B9C
TEAL = (11, 107, 103)        # #0B6B67
TRILHA = (248, 250, 255)     # branco muito levemente azulado
AMBAR = (230, 162, 60)       # #E6A23C
SOMBRA = (18, 26, 55, 92)
ESCALA = 4  # supersampling para bordas suaves


def _misturar(cor_a, cor_b, t):
    return tuple(round(cor_a[i] + (cor_b[i] - cor_a[i]) * t) for i in range(3))


def gradiente(tam):
    """Fundo diagonal e contido, do índigo reflexivo ao teal equilibrado."""
    img = Image.new('RGB', (tam, tam), INDIGO)
    d = ImageDraw.Draw(img)
    divisor = max(1, 2 * (tam - 1))

    # Uma linha por diagonal mantém a geração rápida mesmo no ícone de 1024 px.
    for soma in range(2 * tam - 1):
        t = soma / divisor
        t = t * t * (3 - 2 * t)  # transição suave nas extremidades
        cor = _misturar(INDIGO, TEAL, t)
        if soma < tam:
            pontos = ((0, soma), (soma, 0))
        else:
            borda = soma - (tam - 1)
            pontos = ((borda, tam - 1), (tam - 1, borda))
        d.line(pontos, fill=cor, width=1)
    return img


def _bezier(p0, p1, p2, p3, passos=32):
    """Amostra uma curva cúbica sem depender de uma biblioteca vetorial."""
    pontos = []
    for indice in range(passos + 1):
        t = indice / passos
        u = 1 - t
        pontos.append((
            u ** 3 * p0[0] + 3 * u * u * t * p1[0]
            + 3 * u * t * t * p2[0] + t ** 3 * p3[0],
            u ** 3 * p0[1] + 3 * u * u * t * p1[1]
            + 3 * u * t * t * p2[1] + t ** 3 * p3[1],
        ))
    return pontos


def _ponto_bezier(p0, p1, p2, p3, t):
    u = 1 - t
    return (
        u ** 3 * p0[0] + 3 * u * u * t * p1[0]
        + 3 * u * t * t * p2[0] + t ** 3 * p3[0],
        u ** 3 * p0[1] + 3 * u * u * t * p1[1]
        + 3 * u * t * t * p2[1] + t ** 3 * p3[1],
    )


def _estrela_quatro_pontas(cx, cy, raio, raio_interno):
    """Polígono compacto que permanece nítido em tamanhos pequenos."""
    return [
        (cx, cy - raio),
        (cx + raio_interno, cy - raio_interno),
        (cx + raio, cy),
        (cx + raio_interno, cy + raio_interno),
        (cx, cy + raio),
        (cx - raio_interno, cy + raio_interno),
        (cx - raio, cy),
        (cx - raio_interno, cy - raio_interno),
    ]


def desenhar_rota(d, cx, cy, lado):
    """Desenha a trilha, três marcos e a estrela final da marca."""
    esquerda = cx - lado / 2
    topo = cy - lado / 2

    def p(x, y):
        return esquerda + x * lado, topo + y * lado

    inicio = p(0.24, 0.81)
    controle_1 = p(0.13, 0.63)
    controle_2 = p(0.62, 0.68)
    meio = p(0.48, 0.51)
    controle_3 = p(0.34, 0.33)
    controle_4 = p(0.68, 0.39)
    chegada = p(0.72, 0.21)

    trecho_1 = _bezier(inicio, controle_1, controle_2, meio)
    trecho_2 = _bezier(meio, controle_3, controle_4, chegada)
    rota = trecho_1 + trecho_2[1:]

    largura_sombra = max(2, round(lado * 0.112))
    largura_trilha = max(2, round(lado * 0.074))
    d.line(rota, fill=SOMBRA, width=largura_sombra, joint='curve')
    d.line(rota, fill=TRILHA, width=largura_trilha, joint='curve')

    marcos = [
        (inicio, TRILHA),
        (_ponto_bezier(inicio, controle_1, controle_2, meio, 0.55), AMBAR),
        (_ponto_bezier(meio, controle_3, controle_4, chegada, 0.47), TRILHA),
    ]
    raio_externo = lado * 0.072
    raio_interno = lado * 0.049
    for (x, y), cor in marcos:
        d.ellipse(
            (x - raio_externo, y - raio_externo,
             x + raio_externo, y + raio_externo),
            fill=SOMBRA,
        )
        d.ellipse(
            (x - raio_interno, y - raio_interno,
             x + raio_interno, y + raio_interno),
            fill=cor,
        )

    # A estrela é o horizonte/objetivo: grande o suficiente para sobreviver a
    # 16 px, mas ainda contida na mesma silhueta da rota.
    raio = lado * 0.112
    interno = lado * 0.037
    deslocamento = lado * 0.015
    d.polygon(
        _estrela_quatro_pontas(
            chegada[0] + deslocamento,
            chegada[1] + deslocamento,
            raio * 1.04,
            interno * 1.04,
        ),
        fill=SOMBRA,
    )
    d.polygon(
        _estrela_quatro_pontas(chegada[0], chegada[1], raio, interno),
        fill=TRILHA,
    )


def gerar(tam, mascaravel=False, fundo_redondo=True):
    t = tam * ESCALA
    base = gradiente(t)

    # Ícones maskable usam o quadrado todo; os demais mantêm a silhueta suave.
    mascara = Image.new('L', (t, t), 0)
    md = ImageDraw.Draw(mascara)
    if mascaravel or not fundo_redondo:
        md.rectangle((0, 0, t, t), fill=255)
    else:
        md.rounded_rectangle((0, 0, t - 1, t - 1), radius=round(t * 0.22), fill=255)

    img = Image.new('RGBA', (t, t), (0, 0, 0, 0))
    img.paste(base, (0, 0), mascara)

    d = ImageDraw.Draw(img, 'RGBA')
    # O maskable segue a zona segura central; a versão comum pode respirar mais.
    lado = t * (0.58 if mascaravel else 0.74)
    desenhar_rota(d, t / 2, t / 2, lado)

    return img.resize((tam, tam), Image.Resampling.LANCZOS)


def gerar_foreground(tam):
    """Foreground adaptativo: somente a marca, transparente e na zona segura.

    O Android considera seguros os 66/108 centrais. O desenho usa 58% da tela,
    deixando folga para máscaras circulares, squircles e movimentos do launcher.
    """
    t = tam * ESCALA
    img = Image.new('RGBA', (t, t), (0, 0, 0, 0))
    d = ImageDraw.Draw(img, 'RGBA')
    desenhar_rota(d, t / 2, t / 2, t * 0.58)
    return img.resize((tam, tam), Image.Resampling.LANCZOS)


def main():
    os.makedirs(SAIDA, exist_ok=True)
    alvos = [
        ('icon-192.png', 192, False),
        ('icon-512.png', 512, False),
        ('icon-maskable-192.png', 192, True),
        ('icon-maskable-512.png', 512, True),
        ('apple-touch-icon.png', 180, False),
        ('icon-1024.png', 1024, False),
    ]
    for nome, tam, mask in alvos:
        img = gerar(tam, mascaravel=mask)
        img.save(os.path.join(SAIDA, nome), 'PNG', optimize=True)
        print(f'{nome:28} {tam}x{tam}')

    # Favicon multi-resolução; os nomes e tamanhos permanecem compatíveis.
    fav = gerar(64)
    fav.save(
        os.path.join(SAIDA, 'favicon.ico'),
        'ICO',
        sizes=[(16, 16), (32, 32), (48, 48), (64, 64)],
    )
    print(f'{"favicon.ico":28} 16/32/48/64')


if __name__ == '__main__':
    main()
