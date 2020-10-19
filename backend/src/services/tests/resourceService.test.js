import { resourceRepo } from '../../repositories';
import { resourceService } from '../resourceService';

test('update resource service test: with kingdomId', async () => {
  let spy = jest.spyOn(resourceRepo, 'updateResources');
  spy.mockReturnValue({results: [], fields: 'sheeps'});

  let info = await resourceService.updateResources(56);
  expect(info).toEqual({results: [], fields: 'sheeps'});
});
