export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <section className="intro">
        <h1>GRND doesn't shake. It performs.</h1>
      </section>
      <section className="product-overview">
        <div className="header-1">
          <h1>Every Rep Starts With</h1>
        </div>
        <div className="header-2">
          <h1>GRND Shaker</h1>
        </div>
        <div className="circular-mask"></div>
        <div className="tooltips">
          <div className="tooltip">
            <div className="icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z"
                />
              </svg>
            </div>
            <div className="divider"></div>
            <div className="title">
              <h2>Built to last</h2>
            </div>
            <div className="description">
              <p>
                Designed to match the demands of any workout environment, making
                it a reliable companion for athletes and fitness enthusiasts. No
                matter the intensity, GRND stands strong.
              </p>
            </div>
          </div>
          <div className="tooltip">
            <div className="icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.288 15.038a5.25 5.25 0 0 1 7.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0Z"
                />
              </svg>
            </div>
            <div className="divider"></div>
            <div className="title">
              <h2>Stay synced</h2>
            </div>
            <div className="description">
              <p>
                With app connectivity, GRND track your hydration levels, set
                reminders, and sync with your fitness goals, ensuring you stay
                on top of your hydration game.
              </p>
            </div>
          </div>
        </div>
        <div className="model-container"></div>
      </section>
      <section className="outro">Don't Just Train - GRND.</section>
    </main>
  );
}
