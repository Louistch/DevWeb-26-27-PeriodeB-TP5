import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import FiltrePiquant from './FiltrePiquant.jsx'


describe('FiltrePiquant', () => {
    it('Fournir un burger avec un seuil de 3', () => {
        render(<FiltrePiquant burger={burger} seuil={3}/>);
        const items = screen.getAllByRole('listitem');

        expect(items).toHaveLength(2);
        expect(items).toHaveTextContent('Le gourmand');
        expect(items).toHaveTextContent('Le Signature');
    })
    it('Fournir un burger avec un seuil de 5', () => {
        render(<FiltrePiquant burger={burger} seuil={5}/>);
        const items = screen.getAllByRole('listitem');

        expect(items).toHaveLength(1);
        expect(screen.getByRole('listitem')).toHaveTextContent('Le signature');
    })
    it('Fournir 4 burgers avec un seuil de 0', () => {
        render(<FiltrePiquant burger={burger} seuil={3}/>);
        const items = screen.getAllByRole('listitem');
        expect(screen.getByRole('listitem')).toHaveLength(4);
    })
    it('Fournir un message quand un burger ne correspond pas', () => {
        render(<FiltrePiquant burger={[]} seuil={3}/>);
        expect(screen.getByText('Aucun burger ne correspond')).toBeInTheDocument();
    })
})