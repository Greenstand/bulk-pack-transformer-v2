const axios = require('axios').default;

const config = require('../../config/config');

const Session = ({
  id,
  device_configuration_id,
  originating_wallet_registration_id,
  target_wallet,
  check_in_photo_url,
  track_url,
  organization,
  organization_id,
  key,
  start_time,
}) =>
  Object.freeze({
    id,
    device_configuration_id,
    originating_wallet_registration_id,
    target_wallet,
    check_in_photo_url,
    track_url,
    organization,
    // Left undefined when the app sent none, so JSON drops the key and
    // field-data versions without this field keep accepting the session.
    organization_id,
    bulk_pack_file_name: key,
    start_time,
    bulk_pack_version: 'v2',
  });

const createSession = async (sessionObject) => {
  // post to the field-data microservice
  await axios.post(
    `${config.treetrackerFieldDataUrl}/session`,
    Session(sessionObject),
  );
};

module.exports = {
  createSession,
  Session,
};
