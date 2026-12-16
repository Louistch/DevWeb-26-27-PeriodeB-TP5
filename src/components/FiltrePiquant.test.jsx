import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import FiltrePiquant from './FiltrePiquant.jsx'


describe('FiltrePiquant', () => {
    it('Fournir un burger avec un seuil de 3', () => {
        render(<FiltrePiquant burger={burger} seuil={3}/>)
        const items = screen.getAllByRole('listitem');

        expect(items).toHaveLength(2);
        expect(items).toHaveTextContent('Le gourmand')
        expect(items).toHaveTextContent('Le Signature')
    })

})