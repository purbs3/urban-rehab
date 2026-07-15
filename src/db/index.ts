import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import * as schema from "./schema";

const fs = require('fs');
const pg = require('pg');
const url = require('url');

const config = {
  user: "avnadmin",
  password: "AVNS_0UDl8ObcvXn74GYtAUV",
  host: "pg-3805ad12-purabsinha1-5a63.a.aivencloud.com",
  port: 23947,
  database: "defaultdb",
  ssl: {
    rejectUnauthorized: true,
    ca: `-----BEGIN CERTIFICATE-----
MIIEUDCCArigAwIBAgIUM16NwUVnz7WiREQCj0IV2bGCzAMwDQYJKoZIhvcNAQEM
BQAwQDE+MDwGA1UEAww1N2Y5YzA2MzEtZTVmNi00M2U3LWEyODMtOThjYzhhMzg1
Njg4IEdFTiAxIFByb2plY3QgQ0EwHhcNMjUxMTAzMTc1MzQzWhcNMzUxMTAxMTc1
MzQzWjBAMT4wPAYDVQQDDDU3ZjljMDYzMS1lNWY2LTQzZTctYTI4My05OGNjOGEz
ODU2ODggR0VOIDEgUHJvamVjdCBDQTCCAaIwDQYJKoZIhvcNAQEBBQADggGPADCC
AYoCggGBAOBCEmU8fdDSL6IjRymVCxmx172I91DqlBxD+L0w9Ecv2KwshP7Xy3SA
zhwIwSVsoIIIWvF6PSUBEXj8NOdvIQYr5EBrSiH/KdWrN6VnTWCc81D95CGeqSR3
RjgLD4LNekgWRBWJ3LTvLbDUo3iauz69Sor7ukcAf8vKXfn9Yfl9VkLfN3hLbCbi
f47wCHhZxe7z5KiKGaKNrDF8l8fLnnUIe22Kbd4AgCnZcSRNRNJvuDFndAveu/I3
Uhws7CxD2r+K2X9OWtDfQqBX/bj+GvTOPgcLDYR/uXQjNODDNh9nQUzd6pRF5sad
E5cePHlbUkVSFWoSi+KA4yy00BP9FTt7eD2P9gi7bGATsN5OpRihF8hFSrfEUGZi
I4MhIGeylPINdjAaZggZoZtNM4V7hmAyDuxKUqtA+aHiGVQs9MHFUNespNliai9Q
/DuORuTXCS8i/NVxlZjiiXO6N1wWG5jXY9LQF9WkntBZQAOs9SmXCOSa4Ead7942
z505PTQqFwIDAQABo0IwQDAdBgNVHQ4EFgQURIO8LqGCxnhFS1IDPo+iQQwhBiQw
EgYDVR0TAQH/BAgwBgEB/wIBADALBgNVHQ8EBAMCAQYwDQYJKoZIhvcNAQEMBQAD
ggGBANl6zogxrLYE/J27PZujTEaCXISXac6rrKw2LifH8QE7JwZxfDScozdj6Btq
a7WC59U4EWKvH3zXTBO06VeYHkgcqKBNYgviS/xDSv2BaXy/yEZxHbIRdnRjhRk+
JX52Pg/DsTM48NBLy53x7VwBQ7cLhR9DFCCOElQjhzjCJm2jW8MYyy7w4MNm/Jjp
y1T+ZBbpu7XuNtn17dqb5Q5HcOg3UpVffoEMYCY5EBXjdXVe6ymMOkplMFL2u/xx
mbvaT1CPaBFOnJUa+0+ozhd8RRAFIyNlsAkh+Kiwt0mwgFF9n9YoxXpjNrxkb5Lb
ziNTQtg7YvHYy7++9s4wF8GdRONZFKASCmX3a5a+eQnGJm0QnUZz222iIPQLqw5v
UEzxfkq0HD62ZPoDjP1TMW7asrpGoz9DHtdkFl+pb05fyGyTMJkO+DJGUHN5QZ05
rhl7J3NGVwboiAG28xEx79Pe6zhbY/s6nyqJOTnEhQlg5StNq6uvN6qQV5c975cv
FOokJw==
-----END CERTIFICATE-----`,
  },
};

const client = new pg.Client(config);
client.connect(function (err) {
  if (err)
    throw err;
  client.query("SELECT VERSION()", [], function (err, result) {
    if (err)
      throw err;

    console.log(result.rows[0].version);
    client.end(function (err) {
      if (err)
        throw err;
    });
  });

});
const pool = new Pool(config);
export const db = drizzle(pool, { schema });