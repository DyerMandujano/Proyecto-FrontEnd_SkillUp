/**
 * Constructor de nodos para docx-preview compatible con la CSP:
 * los <style> llevan el nonce de la página y los estilos de cada elemento se aplican
 * por CSSOM (permitido) en lugar del atributo style (bloqueado).
 */
export function crearNodoDocx(nonce: string | null) {
  const crear = (elem: any): Node => {
    if (typeof elem === 'string') return document.createTextNode(elem);
    if (elem instanceof Node) return elem;

    const { ns, tagName, className, style, children, ...props } = elem;
    if (tagName === '#comment') return document.createComment(children ? children[0] : '');

    const nodo: any = tagName === '#fragment'
      ? document.createDocumentFragment()
      : ns ? document.createElementNS(ns, tagName) : document.createElement(tagName);

    if (tagName !== '#fragment') {
      if (tagName === 'style' && nonce) nodo.nonce = nonce;
      if (className) nodo.setAttribute('class', className);
      if (typeof style === 'string') nodo.style.cssText = style;
      else if (style) Object.assign(nodo.style, style);
      for (const [clave, valor] of Object.entries(props)) {
        if (valor !== undefined) nodo[clave] = valor;
      }
    }
    children?.forEach((hijo: any) => nodo.appendChild(crear(hijo)));
    return nodo;
  };
  return crear;
}
