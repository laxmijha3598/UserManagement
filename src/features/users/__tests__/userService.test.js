import { userService } from '../../../services/userService';
import { apiClient } from '../../../services/apiClient';

jest.mock('../../../services/apiClient', () => {
  const actual = jest.requireActual('../../../services/apiClient');
  return {
    ...actual,
    apiClient: {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn()
    }
  };
});

describe('userService', () => {
  beforeEach(() => {
    apiClient.get.mockReset();
    apiClient.post.mockReset();
    apiClient.put.mockReset();
    apiClient.delete.mockReset();
  });

  it('fetchUsers returns data', async () => {
    apiClient.get.mockResolvedValue({ data: [{ id: 1 }] });
    const data = await userService.fetchUsers();
    expect(data).toEqual([{ id: 1 }]);
    expect(apiClient.get).toHaveBeenCalledWith('/users');
  });

  it('createUser posts payload', async () => {
    apiClient.post.mockResolvedValue({ data: { id: 101 } });
    const data = await userService.createUser({ name: 'A' });
    expect(data).toEqual({ id: 101 });
    expect(apiClient.post).toHaveBeenCalledWith('/users', { name: 'A' });
  });

  it('updateUser puts payload', async () => {
    apiClient.put.mockResolvedValue({ data: { id: 1 } });
    const data = await userService.updateUser(1, { name: 'B' });
    expect(data).toEqual({ id: 1 });
    expect(apiClient.put).toHaveBeenCalledWith('/users/1', { name: 'B' });
  });

  it('deleteUser sends delete', async () => {
    apiClient.delete.mockResolvedValue({});
    await userService.deleteUser(1);
    expect(apiClient.delete).toHaveBeenCalledWith('/users/1');
  });
});


