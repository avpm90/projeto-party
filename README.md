# BDAY · Episódio XXXII

I built a guest list for my costume party while studying at Ironhack. This version turns the invitation into a space disco poster and gives each guest a printable ticket. The interface is in Brazilian Portuguese.

![Invitation on desktop](docs/poster.jpg)

[Open the invitation](https://avpm90.github.io/projeto-party/) · Demo only. Your guest list stays in this browser.

## Try it locally

From the repository root, with Node.js and npm installed, run these commands in PowerShell.

```powershell
npm.cmd ci
npm.cmd start
```

Open [localhost:3000/projeto-party/](http://localhost:3000/projeto-party/). Choose **Confirmar presença**, enter a name and costume, then generate a ticket. Open **Lista de convidados** to view, edit or cancel an RSVP. Use the browser print dialog to save a PDF.

<img src="docs/ticket.jpg" width="300" alt="Sample ticket for a space pilot">

## Demo limits

The React app uses React Router and browser local storage in place of the original IronRest endpoint. Each browser and origin has a separate list. Anyone using that browser profile can change its entries. Clearing site data removes them. Use sample names. There is no shared event database, authentication or admission validation. The barcode is decorative.

## Checks

```powershell
npm.cmd test -- --watchAll=false --runInBand
npm.cmd run build
```

## Credits

[Angelo Martins](https://github.com/avpm90) · [Original Ironhack project](https://github.com/avpm90/projeto-party) · [Course presentation](https://docs.google.com/presentation/d/18AbAp7Tl2CwcqtAXB5qOByCiwbXVgB2yO-BQMbKGCms/edit?usp=sharing)

The astronaut poster was generated with OpenAI image generation for this redesign.