import { Link } from "react-router-dom";

/**
 * Displays a list of activities.
 * Each activity name links to its own detail page.
 */
export default function ActivityList({ activities }) {
  return (
    <ul>
      {activities.map((activity) => (
        <li key={activity.id}>
          <Link to={`/activities/${activity.id}`}>{activity.name}</Link>
        </li>
      ))}
    </ul>
  );
}
