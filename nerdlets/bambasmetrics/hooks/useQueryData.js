import { NerdGraphQuery } from "nr1";
import { useState, useEffect } from "react";

export default function useQueryData(accountId, queryStr, refreshTime) {
  const [resultQuery, setResultQuery] = useState(null);

  useEffect(() => {
    const runQueries = async () => {
      try {
        const query = `
          query($accountId: Int!) {
            actor {
              account(id: $accountId) {
                nrql(query: "${queryStr}") {
                  results
                }
              }
            }
          }
        `;

        const queryResp = await NerdGraphQuery.query({
          query: query,
          variables: { accountId }
        });

        const res = queryResp?.data?.actor?.account?.nrql?.results || [];
        setResultQuery(res);
      } catch (err) {
        console.error("NerdGraph error:", err);
      }
    };

    runQueries();
    const interval = setInterval(runQueries, refreshTime || 60000);
    return () => clearInterval(interval);
  }, [accountId]);

  return resultQuery;
}
