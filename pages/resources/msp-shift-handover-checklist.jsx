import ContentPage from '../../components/ContentPage';
import catalog from '../../content/site/resources';

export default function Page() {
  return <ContentPage {...catalog.handover} />;
}
