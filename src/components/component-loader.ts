import { ComponentLoader } from 'adminjs';
import ChallengeLeaderboard from './LeaderBoard.js';

const componentLoader = new ComponentLoader();

const Components = {
  MyCustomAction: componentLoader.add(
    'MyCustomAction',
    './send-notification-action',
  ),
  BulkCreate: componentLoader.add('BulkCreate', './BulkCreate'),
  AssetTransfer: componentLoader.add('AssetTransfer', './AssetTransfer'),
  ImagePreview: componentLoader.add('ImagePreview', './ImagePreview'),
  FeedImagePreview: componentLoader.add(
    'FeedImagePreview',
    './FeedImagePreview',
  ),
  BrandLogoPreview: componentLoader.add(
    'BrandLogoPreview',
    './BrandLogoPreview',
  ),
  BrandBackgroundPreview: componentLoader.add(
    'BrandBackgroundPreview',
    './BrandBackgroundPreview',
  ),
  SendRegionalNotification: componentLoader.add(
    'SendRegionalNotification',
    './SendRegionalNotification',
  ),
  CollectionNotification: componentLoader.add(
    'CollectionNotification',
    './CollectionNotification',
  ),
  PoiGroupIconPreview: componentLoader.add(
    'PoiGroupIconPreview',
    './PoiGroupIconPreview',
  ),
  PoiBulkCreate: componentLoader.add('PoiBulkCreate', './PoiBulkCreate'),
  QRCodeComponent: componentLoader.add('QRCodeComponent', './QRCodeComponent'),
  LeaderBoard: componentLoader.add(
    'LeaderBoard',
    './LeaderBoard',
  ),
};

export { componentLoader, Components };
