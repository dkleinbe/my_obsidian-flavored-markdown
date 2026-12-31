

const setupMinimalSettings = () => { 
    
    document.body.classList.add(
        settings.lightStyle,
        settings.lightScheme,
        settings.darkStyle,
        settings.darkScheme
    );
    
    document.body.classList.toggle('borders-none', !settings.bordersToggle);
    document.body.classList.toggle('colorful-headings', settings.colorfulHeadings);
    document.body.classList.toggle('colorful-frame', settings.colorfulFrame);
    document.body.classList.toggle('colorful-active', settings.colorfulActiveStates);
    document.body.classList.toggle('minimal-focus-mode', settings.focusMode);
    document.body.classList.toggle('links-int-on', settings.underlineInternal);
    document.body.classList.toggle('links-ext-on', settings.underlineExternal);
    document.body.classList.toggle('full-width-media', settings.fullWidthMedia);
    document.body.classList.toggle('img-grid', settings.imgGrid);
    document.body.classList.toggle('minimal-status-off', !settings.minimalStatus);
    document.body.classList.toggle('full-file-names', !settings.trimNames);
    document.body.classList.toggle('labeled-nav', settings.labeledNav);
    document.body.classList.toggle('minimal-folding', settings.folding);
    
    document.body.classList.add(
        settings.chartWidth,
        settings.tableWidth,
        settings.imgWidth,
        settings.iframeWidth,
        settings.mapWidth
    );

    
    setCssProps(document.body, {
        '--font-ui-small': `${settings.textSmall}px`,
        '--line-height': `${settings.lineHeight}`,
        '--line-width': `${settings.lineWidth}rem`,
        '--line-width-wide': `${settings.lineWidthWide}rem`,
        '--max-width': `${settings.maxWidth}%`,
    });        
    
}

function setCssProps(elt: HTMLElement, props: Record<string, string>): void {
  for (const [k, v] of Object.entries(props)) {
    elt.style.setProperty(k, v);
  }
}

document.addEventListener("nav", setupMinimalSettings);
document.addEventListener("render", setupMinimalSettings);