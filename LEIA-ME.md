# Convite 75 anos — Clotilde

## Onde mudar cada coisa

| O que queres mudar | Ficheiro |
|---|---|
| Textos, programa, local, dress code, presentes, contactos | `invite/template.html` |
| Senha do gerador e texto das mensagens do WhatsApp | `public/gerador.html` |
| Música | `public/musica.m4a` (troca o ficheiro, mantendo o nome) |
| Fotos do convite | `public/fotos/foto-1.jpg` e `foto-2.jpg` |
| Imagem que aparece no WhatsApp (1200x630) | `public/og.jpg` |
| Endereço do site | `lib/config.ts` e variável `NEXT_PUBLIC_SITE_URL` no Vercel |

Dica: no VS Code carrega **Ctrl+F** dentro do ficheiro e procura o texto que queres mudar (por exemplo "Salão de Festas").

## Como actualizar (VS Code → GitHub → Vercel)

1. Abre a pasta do projecto no VS Code (*File → Open Folder*).
2. Edita e grava o ficheiro (**Ctrl+S**).
3. Abre o terminal do VS Code (**Ctrl+'**) e escreve:

```
git add .
git commit -m "Actualizei o convite"
git push
```

(Ou usa o painel **Source Control** à esquerda: escreve uma mensagem, carrega em *Commit* e depois em *Sync Changes*.)

4. O Vercel detecta o *push* e publica sozinho em cerca de 1 minuto. Podes ver o progresso no painel do Vercel, em *Deployments*.
5. Abre o convite e actualiza a página (se ainda vires a versão antiga, abre num separador anónimo).

Não precisas de correr nenhum comando extra: o Vercel gera o convite a partir de `invite/template.html` em cada publicação.

## Ver as alterações no computador antes de publicar (opcional)

```
npm install
npm run dev
```

Abre `http://localhost:3000` (convite), `http://localhost:3000/gerador` (gerador) e `http://localhost:3000/c/maria-santos?p=2` (convite de exemplo para "Maria Santos", 2 pessoas). Para parar, carrega em **Ctrl+C**.

## Gerador

- Endereço: `o-teu-site.vercel.app/gerador`. Senha inicial: `clotilde75`. Para mudar, edita a linha `var SENHA="clotilde75"` em `public/gerador.html`.
- A lista de convidados fica guardada só no navegador onde a escreveste.

## Se o WhatsApp mostrar a pré-visualização antiga

O WhatsApp guarda a imagem e o título durante algum tempo. Envia o link com um pequeno extra no fim (por exemplo `?v=2`) para forçar a actualização.
