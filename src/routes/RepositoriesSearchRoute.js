import { useSearchParams } from "react-router-dom";
import useRepositories from "../hooks/useRepositories";
import RepositoriesListItem from "../components/repositories/RepositoriesListItem";

function RepositoriesSearchRoute() {
  const [params] = useSearchParams();
  const {
    data: repositories,
    isLoading,
    error,
  } = useRepositories(params.get("q"));

  if (isLoading) {
    return "Loading.......";
  } else if (error) {
    return error.mesaage;
  }

  const renderRepositories = repositories.map((r) => {
    return <RepositoriesListItem key={r.id} repository={r} />;
  });

  return <div className="container mx-auto">{renderRepositories}</div>;
}
export default RepositoriesSearchRoute;
