import { createElement } from 'lwc';

export default class LightningCard extends HTMLElement {
    static observedAttributes = ['title'];

    connectedCallback() {
        const div = document.createElement('div');

        const title = this.getAttribute('title') || '';

        div.innerHTML = `
            <div class="card-title">${title}</div>
            <slot></slot>
        `;

        this.appendChild(div);
    }
}