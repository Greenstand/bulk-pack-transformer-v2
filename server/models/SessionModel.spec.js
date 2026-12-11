const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai');
const { default: axios } = require('axios');

chai.use(sinonChai);

const { expect } = chai;
const { createSession, Session } = require('./SessionModel');
const config = require('../../config/config');

describe('Session Model', () => {
  it('Session Models should return defined fields', () => {
    const session = Session({});
    expect(session).to.have.keys([
      'id',
      'device_configuration_id',
      'originating_wallet_registration_id',
      'target_wallet',
      'check_in_photo_url',
      'track_url',
      'organization',
      'organization_id',
      'bulk_pack_file_name',
      'start_time',
      'bulk_pack_version',
    ]);
  });

  it('should make a call to the session external API endpoint', async () => {
    const sessionObject = {
      id: 'id',
      device_configuration_id: 'device_configuration_id',
      originating_wallet_registration_id: 'originating_wallet_registration_id',
      target_wallet: 'target_wallet',
      check_in_photo_url: 'check_in_photo_url',
      track_url: 'track_url',
      organization: 'organization',
      key: 'bulk_pack_file_name',
      start_time: new Date().toISOString(),
    };

    const axiosStub = sinon.stub(axios, 'post');
    const sessionUrlStub = sinon.stub(config, 'treetrackerFieldDataUrl');

    sessionUrlStub.get(() => 'sessionUrl');
    await createSession(sessionObject);
    delete sessionObject.key;
    expect(axiosStub).calledWith('sessionUrl/session', {
      ...sessionObject,
      organization_id: undefined,
      bulk_pack_file_name: 'bulk_pack_file_name',
      bulk_pack_version: 'v2',
    });
    axiosStub.restore();
    sessionUrlStub.restore();
  });

  it('should pass organization_id through to field-data', async () => {
    const axiosStub = sinon.stub(axios, 'post');
    const sessionUrlStub = sinon.stub(config, 'treetrackerFieldDataUrl');
    sessionUrlStub.get(() => 'sessionUrl');

    await createSession({ id: 'id', organization_id: '178', key: 'k' });
    expect(axiosStub.firstCall.args[1].organization_id).to.equal('178');

    axiosStub.restore();
    sessionUrlStub.restore();
  });

  it('should not send organization_id when the app sent none', async () => {
    const session = Session({ id: 'id', key: 'k' });
    expect(JSON.parse(JSON.stringify(session))).to.not.have.key(
      'organization_id',
    );
  });
});
