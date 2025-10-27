// PetStore - Users CRUD con usernames coherentes con los nombres
// Flujo completo:
// 1) Crear usuario 'jhondoe' (John Doe)
// 2) Buscar 'jhondoe'
// 3) Actualizar -> username 'kevinazua', firstName 'Kevin', lastName 'Azua', email nuevo
// 4) Buscar 'kevinazua'
// 5) Eliminar 'kevinazua'
// 6) Verificar 404 al consultar 'kevinazua'

describe('PetStore - Users CRUD (John Doe → Kevin Azua)', () => {
  const originalUsername = 'jhondoe';
  const updatedUsername  = 'kevinazua';

  // 1️⃣ Crear: John Doe
  const createBody = {
    id: 100001,
    username: originalUsername,
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    password: 'password123',
    phone: '1234567890',
    userStatus: 1
  };

  // 3️⃣ Actualizar: Kevin Azua
  const updateBody = {
    id: 200002,
    username: updatedUsername,
    firstName: 'Kevin',
    lastName: 'Azua',
    email: 'kevin.azua@example.com',
    password: '1234567890',
    phone: '0987654321',
    userStatus: 1
  };

  it('Create a user - Crear un usuario', () => {
    cy.request('POST', '/user', createBody).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property('code', 200);
      expect(res.body).to.have.property('type', 'unknown');
      expect(res.body).to.have.property('message', String(createBody.id));
    });
  });

  it('Search the created user - Buscar el usuario creado', () => {
    cy.request('GET', `/user/${originalUsername}`).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.include({
        username: originalUsername,
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com'
      });
    });
  });

  it('Update the name and email of the user - Actualizar el nombre y el correo del usuario', () => {
    cy.request('PUT', `/user/${originalUsername}`, updateBody).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property('code', 200);
      expect(res.body).to.have.property('type', 'unknown');
      expect(res.body).to.have.property('message', String(updateBody.id));
    });
  });

  it('Search the updated user - Buscar el usuario actualizado', () => {
    cy.request('GET', `/user/${updatedUsername}`).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.include({
        username: updatedUsername,
        firstName: 'Kevin',
        lastName: 'Azua',
        email: 'kevin.azua@example.com'
      });
    });
  });

  it('Delete the user - Eliminar el usuario', () => {
    cy.request('DELETE', `/user/${updatedUsername}`).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property('code', 200);
      expect(res.body).to.have.property('type', 'unknown');
      expect(res.body).to.have.property('message', updatedUsername);
    });
  });

  it('Verify user is deleted - Verificar que el usuario fue eliminado', () => {
    cy.request({
      method: 'GET',
      url: `/user/${updatedUsername}`,
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.eq(404);
      expect(res.body).to.have.property('type', 'error');
      expect(res.body).to.have.property('message', 'User not found');
    });
  });
});
