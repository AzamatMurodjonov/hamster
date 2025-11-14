import { useState, useEffect } from "react";
import "./App.css";
import hamster from "/public/hamster.png";
import m from "/public/m.png";
import meme from "/public/meme.png";
import x10 from "/public/x10.png";
import hamster1 from "/public/hamster1.png";
import { SiBinance } from "react-icons/si";
import { TbCoinFilled } from "react-icons/tb";
import { RiFlashlightFill } from "react-icons/ri";
import { GiWarPick } from "react-icons/gi";
import { FaUsers } from "react-icons/fa6";
import { PiCoinsFill } from "react-icons/pi";
import coin from "/public/coin.png";
import bg from "/public/bg.png";
import combat from "/public/combat.png";
import hero from "/public/hero.png";
import och from "/public/ochki.png";

function App() {
  const [count, setCount] = useState(0);
  const [modal1, setModal1] = useState(false);
  const [modal2, setModal2] = useState(false);
  const [profit, setProfit] = useState(20);
  const [tap, setTap] = useState(1);
  const [limit, setLimit] = useState(6500);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev + profit);
    }, 1000 * 60);

    return () => clearInterval(interval);
  }, [profit]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLimit((prev) => prev + 100);
    }, 1000 * 60);

    return () => clearInterval(interval);
  }, []);

  function levelTap1() {
    if (count > 1000) {
      setCount((prev) => prev - 1000);
      setTap((prev) => prev + 2);
    } else {
      alert("coin yetarli emas");
    }
  }

  function levelTap2() {
    if (count > 2500) {
      setCount((prev) => prev - 2500);
      setTap((prev) => prev + 3);
    } else {
      alert("coin yetarli emas");
    }
  }

  function levelTap3() {
    if (count > 6000) {
      setCount((prev) => prev - 6000);
      setTap((prev) => prev + 4);
    } else {
      alert("coin yetarli emas");
    }
  }

  function card1() {
    if (count >= 192) {
      setCount((prev) => prev - 192);
      setProfit((prev) => prev + 120);
      alert("successsfull");
    } else {
      alert("coin yetarli emas ");
    }
  }

  function card2() {
    if (count >= 2300) {
      setCount((prev) => prev - 2300);
      setProfit((prev) => prev + 376);
      alert("successsfull");
    } else {
      alert("coin yetarli emas ");
    }
  }

  function card3() {
    if (count >= 11200) {
      setCount((prev) => prev - 11200);
      setProfit((prev) => prev + 997);
      alert("successsfull");
    } else {
      alert("coin yetarli emas ");
    }
  }

  return (
    <div className="hamster-combat">
      <header>
        <h3>Hamster Kombat</h3>
        <div className="controls">
          <button onClick={() => setModal1(!modal1)}>
            <h4>Earn per tap</h4>
            <span>
              <i className="coin">
                <TbCoinFilled />
              </i>
              {tap}
            </span>
          </button>
          <button>
            <h4>Coins to level up</h4>
            <span>10 M</span>
          </button>
          <button>
            <h4>Profit per minut</h4>
            <span>
              <i className="coin">
                <TbCoinFilled />
              </i>
              {profit}
            </span>
          </button>
        </div>
        {modal1 && (
          <div className="level-up">
            <span onClick={() => setModal1(false)} className="x">
              ⨉
            </span>
            <div className="up">
              <div onClick={levelTap1} className="lvl">
                <p>lvl 1</p>
                <span>
                  +2
                  <i className="coin">
                    <TbCoinFilled />
                  </i>
                </span>
                <span>
                  -1000
                  <i className="coin">
                    <TbCoinFilled />
                  </i>
                </span>
              </div>
              <div onClick={levelTap2} className="lvl">
                <p>lvl 2</p>
                <span>
                  +3
                  <i className="coin">
                    <TbCoinFilled />
                  </i>
                </span>
                <span>
                  -2500
                  <i className="coin">
                    <TbCoinFilled />
                  </i>
                </span>
              </div>
              <div onClick={levelTap3} className="lvl">
                <p>lvl 3</p>
                <span>
                  +4
                  <i className="coin">
                    <TbCoinFilled />
                  </i>
                </span>
                <span>
                  -6000
                  <i className="coin">
                    <TbCoinFilled />
                  </i>
                </span>
              </div>
            </div>
          </div>
        )}
      </header>
      <main>
        <div className="clicker">
          <h1>
            <i className="coin">
              <TbCoinFilled />
            </i>
            {count}
          </h1>
          <div className="bg">
            <button
              onClick={() => {
                setCount((count) => count + tap);
                setLimit((limit) => limit - tap);
              }}
            >
              {count >= 0 && count < 4000 ? (
                <img width={"220px"} height={"200px"} src={hamster} alt="" />
              ) : null}
              {count >= 4000 && count < 8000 ? (
                <img width={"220px"} height={"200px"} src={hamster1} alt="" />
              ) : null}
              {count >= 8000 && count < 12000 ? (
                <img width={"220px"} height={"200px"} src={combat} alt="" />
              ) : null}
              {count >= 12000 && count < 16000 ? (
                <img width={"220px"} height={"200px"} src={hero} alt="" />
              ) : null}
              {count >= 16000 && count < 20000 ? (
                <img width={"220px"} height={"200px"} src={och} alt="" />
              ) : null}
            </button>
          </div>
          {modal2 && (
            <div className="booster-box">
              <span className="x" onClick={() => setModal2(false)}>
                ⨉
              </span>
              <div className="cards">
                <div onClick={card1} class="card">
                  <div class="card-top">
                    <img src={m} alt="" />
                    <div class="info">
                      <h3>Top 10 cmc pairs</h3>
                      <p class="profit-text">Profit per hour</p>
                      <span>
                        <i className="coin">
                          <TbCoinFilled />
                        </i>
                        120
                      </span>
                    </div>
                  </div>

                  <hr />
                  <div class="card-bottom">
                    <p>lvl 1</p>
                    <span>
                      <i className="coin">
                        <TbCoinFilled />
                      </i>
                      192
                    </span>
                  </div>
                </div>

                <div onClick={card2} class="card">
                  <div class="card-top">
                    <img src={meme} alt="" />
                    <div class="info">
                      <h3>Mene coins</h3>
                      <p class="profit-text">Profit per hour</p>
                      <span>
                        <i className="coin">
                          <TbCoinFilled />
                        </i>
                        376
                      </span>
                    </div>
                  </div>

                  <hr />
                  <div class="card-bottom">
                    <p>lvl 1</p>
                    <span>
                      <i className="coin">
                        <TbCoinFilled />
                      </i>
                      2.3K
                    </span>
                  </div>
                </div>
                <div onClick={card3} class="card">
                  <div class="card-top">
                    <img src={x10} alt="" />
                    <div class="info">
                      <h3>Margin trading x10</h3>
                      <p class="profit-text">Profit per hour</p>
                      <span>
                        <i className="coin">
                          <TbCoinFilled />
                        </i>
                        997
                      </span>
                    </div>
                  </div>

                  <hr />
                  <div class="card-bottom">
                    <p>lvl 1</p>
                    <span>
                      <i className="coin">
                        <TbCoinFilled />
                      </i>
                      11.2K
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="boost">
          <span>
            <i>
              <RiFlashlightFill />
            </i>
            <span>{limit}</span> / 6500
          </span>
          <h3>Boost</h3>
        </div>
      </main>
      <footer>
        <button onClick={() => setModal2(false)}>
          <i>
            <SiBinance />
          </i>
          Exchange
        </button>
        <button onClick={() => setModal2(!modal2)}>
          <i>
            <GiWarPick />
          </i>
          Mine
        </button>
        <button>
          <i>
            <FaUsers />
          </i>
          Friends
        </button>
        <button>
          <i>
            <PiCoinsFill />
          </i>
          Earn
        </button>
        <button>
          <img src={coin} alt="" />
          Airdrop
        </button>
      </footer>
    </div>
  );
}

export default App;
