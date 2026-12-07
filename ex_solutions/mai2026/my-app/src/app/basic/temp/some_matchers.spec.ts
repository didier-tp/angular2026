import { expect, test, vi } from 'vitest'


test('the shopping list has milk in it', () => {
  const shoppingList = ['milk', 'bread', 'eggs', 'butter']
  expect(shoppingList).toContain('milk')
  expect(shoppingList).toEqual(expect.arrayContaining(['eggs','milk']))//containing sublist any order
})


test('partial object matcher', () => {

const user = {
    id: 1,
    firstname: 'jean',
    lastname : 'Bon',
    email: 'jean.bon@xyz.com',
  }

  // We only care about lastname and email here
  expect(user).toMatchObject({
    lastname: 'Bon',
    email: 'jean.bon@xyz.com',
  })
    
});

test('there is no I in team', () => {
  expect('team').not.toMatch(/I/)
})

test('object has property', () => {
  const user = {
    name: 'Alice',
    address: { city: 'Paris', zip: '75001' }
  }

  expect(user).toHaveProperty('name')
  expect(user).toHaveProperty('name', 'Alice')
  expect(user).toHaveProperty('address.city', 'Paris')
  expect(user).toHaveProperty('address.zip')
})

function createUser(){
    return {
        id: 2,
        firstname: 'alex',
        lastname : 'Therieur',
        email: 'alex.therieur@xyz.com',
        roles : ['user','admin'],
        address: { zip: '75001' , city : 'Paris'}
    };
}

test('user has the right shape via asymmetric matchers', () => {
  const user = createUser()

  expect(user).toEqual({
    id: expect.any(Number),
    firstname: expect.any(String),
    lastname: expect.stringMatching(/[A-Z].*/),
    email: expect.stringContaining('@'),
    roles: expect.arrayContaining(['admin']),
    address: expect.objectContaining({ zip: expect.any(String) , city : expect.any(String)})
  })
})

function divide(a:number,b:number) {
  if (b === 0) {
    throw new Error('Cannot divide by 0')
  }
  return a/b;
}

test('divide by zero throws exception', () => {
  // Check that it throws exception
  expect(() => divide(3,0)).toThrow()

  // Check the error message with regexp
  expect(() => divide(3,0)).toThrow(/divide by 0/)
})

//ng test --include=**/some_matchers.spec.ts