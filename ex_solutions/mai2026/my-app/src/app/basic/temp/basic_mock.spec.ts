import { expect, test, vi } from 'vitest'

test('fonctions de mock générique de base', () => {
  // Créer une fonction mock
  const mockFn = vi.fn()

  // Appeler la fonction mock
  mockFn('arg1', 'arg2')

  // Vérifier que la fonction a été appelée
  expect(mockFn).toHaveBeenCalled()

  // Vérifier les arguments d'appel
  expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2')

  // Vérifier le nombre d'appels
  expect(mockFn).toHaveBeenCalledTimes(1)
})

test('valeurs de retour des mocks', () => {
  // Retourner une valeur spécifique
  const mockWithReturn = vi.fn().mockReturnValue(42)
  expect(mockWithReturn()).toBe(42)

  // Retourner différentes valeurs à chaque appel
  const mockWithMultipleReturns = vi.fn()
    .mockReturnValueOnce('first call')
    .mockReturnValueOnce('second call')
    .mockReturnValue('default')

  expect(mockWithMultipleReturns()).toBe('first call')
  expect(mockWithMultipleReturns()).toBe('second call')
  expect(mockWithMultipleReturns()).toBe('default')

  // Implémenter une fonction personnalisée
  const mockWithImplementation = vi.fn().mockImplementation((a, b) => a + b)
  expect(mockWithImplementation(1, 2)).toBe(3)
})

test('utilisation des spies', () => {
  const user = {
    getName: () => 'John',
    getFullName: (lastName:string) => `John ${lastName}`
  }

  // Créer un spy sur la méthode getName
  const getSpy = vi.spyOn(user, 'getName')

  // L'appel à la méthode fonctionne normalement
  expect(user.getName()).toBe('John')

  // Mais on peut vérifier qu'elle a été appelée
  expect(getSpy).toHaveBeenCalled()

  // On peut aussi modifier le comportement d'un spy
  getSpy.mockReturnValue('Jane')
  expect(user.getName()).toBe('Jane')

  // Restaurer l'implémentation originale
  getSpy.mockRestore()
  expect(user.getName()).toBe('John')
})

//ng test --include=**/basic_mock.spec.ts
