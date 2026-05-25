import Card from "../ui/Card";

function AuthCard({ children }) {

  return (
    <Card className="p-8">
      {children}
    </Card>
  );
}

export default AuthCard;