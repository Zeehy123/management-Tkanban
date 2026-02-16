import Board from "../components/board/Board";
import Layout from "../components/layout/layout";
import BoardHeader from "../components/layout/Navbar";

export default function BoardPage() {
  return (
    <Layout>
      <BoardHeader />
      <Board />
    </Layout>
  );
}
