/* global axios */
import ApiClient from './ApiClient';

class CrmSettingsAPI extends ApiClient {
  constructor() {
    super('crm_settings', { accountScoped: true });
  }

  get() {
    return axios.get(this.url);
  }

  update(data) {
    return axios.put(this.url, { crm_settings: data });
  }
}

export default new CrmSettingsAPI();
