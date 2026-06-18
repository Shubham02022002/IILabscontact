import { faHeart, faLock, faRocket } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSpotify,
  faSalesforce,
  faMeta,
} from "@fortawesome/free-brands-svg-icons";
const App = () => {
  return (
    <div style={{ display: "flex", maxHeight: "100vh", overflow: "hidden" }}>
      <div
        style={{
          backgroundColor: "rgb(41 37 36)",
          flex: 1,
          padding: "2rem",
        }}
      >
        <div
          style={{
            color: "white",
            fontWeight: 600,
            fontSize: "20px",
            margin: "27px",
          }}
        >
          IIElevenLabs
        </div>
        <div
          style={{ maxWidth: "560px", marginTop: "80px", marginLeft: "20px" }}
        >
          <div style={{ display: "flex", color: "white" }}>
            <div style={{ marginRight: "4px" }}>©</div>
            <div style={{ marginRight: "4px" }}>⭐️⭐️⭐️⭐️⭐️</div>
            <div>4.5 rating</div>
          </div>
          <h1 style={{ fontSize: "40px", fontWeight: 300, color: "white" }}>
            Named 2026 Gen AI Leader by G2
          </h1>
          <div style={{ color: "white", margin: "18px" }}>
            <div style={{ display: "flex", margin: "7px 0px 7px 0px" }}>
              <div>
                <FontAwesomeIcon icon={faRocket} />
              </div>
              <div>
                Ship production voice agents in days with specialist support
              </div>
            </div>
            <div style={{ margin: "7px 0px 7px 0px" }}>
              <FontAwesomeIcon icon={faLock} />
              SOC 2, ISO 27001, HIPAA, GDPR, & regional data residency
            </div>
            <div style={{ margin: "7px 0px 7px 0px" }}>
              <FontAwesomeIcon icon={faHeart} />
              Loved by 7.5M+ creators and enterprises
            </div>
          </div>

          <div
            style={{
              marginTop: "100px",
              height: "200px",
            }}
          >
            <div
              style={{
                border: "none",
                borderBottom: "2px dotted gray",
                height: "1px",
                marginLeft: "30px",
                maxWidth: "470px",
              }}
            ></div>

            <div
              style={{
                maxWidth: "470px",
                display: "flex",
                marginLeft: "30px",
                // backgroundColor: "yellow",
              }}
            >
              <div
                style={{
                  flex: 1,
                  marginTop: "20px",
                  marginLeft: "10px",
                  padding: "8px",
                }}
              >
                <h3
                  style={{
                    color: "rgb(255 255 255 / 80%)",
                    fontSize: "small",
                    marginBottom: "33px",
                  }}
                >
                  The world's top brands run on ElevenLabs
                </h3>
                <div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-evenly",
                      alignItems: "center",
                      color: "rgb(255 255 255 / 80%)",
                    }}
                  >
                    <FontAwesomeIcon size={"2x"} icon={faMeta} />
                    <FontAwesomeIcon size={"2x"} icon={faSalesforce} />
                    <FontAwesomeIcon size={"2x"} icon={faSpotify} />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-evenly",
                      alignItems: "center",
                      color: "rgb(255 255 255 / 80%)",
                    }}
                  >
                    <FontAwesomeIcon size={"2x"} icon={faMeta} />
                    <FontAwesomeIcon size={"2x"} icon={faSalesforce} />
                    <FontAwesomeIcon size={"2x"} icon={faSpotify} />
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-evenly",
                      alignItems: "center",
                      color: "rgb(255 255 255 / 80%)",
                    }}
                  >
                    <FontAwesomeIcon size={"2x"} icon={faMeta} />
                    <FontAwesomeIcon size={"2x"} icon={faSalesforce} />
                    <FontAwesomeIcon size={"2x"} icon={faSpotify} />
                  </div>
                </div>
              </div>
              <div
                style={{
                  border: "none",
                  borderLeft: "2px dotted gray",
                  // borderBottom: "2px dotted gray",
                  height: "200px",
                  marginLeft: "30px",
                  maxWidth: "1px",
                  flex: 1,
                }}
              ></div>
              <div
                style={{
                  flex: 1,
                  marginTop: "20px",
                  marginLeft: "10px",
                  padding: "8px",
                }}
              >
                <p
                  style={{
                    color: "rgb(255 255 255 / 80%)",
                    fontSize: "small",
                    marginBottom: "33px",
                  }}
                >
                  Recognized across every market we serve
                </p>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    rowGap: 8,
                    columnGap: 15,
                    marginLeft: "20px",
                  }}
                >
                  <img src="/img.webp" height={65} width={65} alt="" />
                  <img src="/img.webp" height={65} width={65} alt="" />
                  <img src="/img.webp" height={65} width={65} alt="" />
                  <img src="/img.webp" height={65} width={65} alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          backgroundColor: "#FDFCFC",
          flex: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <h1 style={{ fontSize: "41px", fontWeight: 300 }}>
              Contact sales form
            </h1>
            <p style={{ color: "gray", marginBottom: "28px" }}>
              Please fill out the form below to get started
            </p>
          </div>

          <div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginBottom: "12px",
              }}
            >
              <label
                htmlFor="website"
                style={{
                  fontWeight: "300",
                  marginBottom: "5px",
                  marginLeft: "7px",
                }}
              >
                Company Website
              </label>
              <input
                type="text"
                placeholder="elevenlabs.io"
                size={35}
                style={{
                  border: "1px solid rgb(235 232 228)",
                  height: "40px",
                  borderRadius: "13px",
                  padding: "8px",
                  margin: "8px",
                  backgroundColor: "white",
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <label
                htmlFor="email"
                style={{
                  fontWeight: "300",
                  marginBottom: "5px",
                  marginLeft: "7px",
                }}
              >
                Business Email
              </label>
              <input
                type="email"
                placeholder="example@elevenlabs.io"
                size={35}
                style={{
                  border: "1px solid rgb(235 232 228)",
                  height: "40px",
                  borderRadius: "13px",
                  padding: "8px",
                  margin: "8px",
                  backgroundColor: "white",
                }}
              />
            </div>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              maxWidth: "55%",
              margin: "40px",
            }}
          >
            <div
              style={{
                backgroundColor: "#6E6E6E",
                borderRadius: "24px",
                height: "43px",
                width: "67px",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                // flex: 1,
              }}
            >
              <button style={{ color: "white" }}>Next</button>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                // flex: 1,
                width: "65%",
              }}
            >
              <div
                style={{
                  backgroundColor: "black",
                  height: "4px",
                  width: "101px",
                  borderRadius: "2px",
                  margin: "5px",
                }}
              ></div>
              <div
                style={{
                  backgroundColor: "#D7D2CC",
                  height: "4px",
                  width: "101px",
                  borderRadius: "2px",
                  margin: "5px",
                }}
              ></div>
              <div
                style={{
                  backgroundColor: "#D7D2CC",
                  height: "4px",
                  width: "101px",
                  borderRadius: "2px",
                  margin: "5px",
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
