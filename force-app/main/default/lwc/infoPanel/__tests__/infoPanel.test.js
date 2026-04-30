import { createElement } from 'lwc';
import InfoPanel from 'c/infoPanel';

describe('c-info-panel', () => {

    afterEach(() => {
        while (document.body.firstChild) {
            document.body.removeChild(document.body.firstChild);
        }
    });

    it('renders lightning-card with correct title', () => {
        const element = createElement('c-info-panel', {
            is: InfoPanel
        });

        document.body.appendChild(element);

        const card = element.shadowRoot.querySelector('lightning-card');
        expect(card).not.toBeNull();
        expect(card.getAttribute('title')).toBe('Account Info');
    });

    it('renders inner content correctly', () => {
        const element = createElement('c-info-panel', {
            is: InfoPanel
        });

        document.body.appendChild(element);

        const content = element.shadowRoot.querySelector('.content');
        expect(content.textContent).toBe('Some inner content');
    });

});