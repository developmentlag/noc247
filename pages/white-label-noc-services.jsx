import ContentPage from '../components/ContentPage';
import catalog from '../content/site/services';

export default function Page() {
  return <ContentPage {...catalog.whiteLabel} />;
}
