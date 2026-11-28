import ContentPage from '../components/ContentPage';
import catalog from '../content/site/tools';

export default function Page() {
  return <ContentPage {...catalog.servicenow} />;
}
