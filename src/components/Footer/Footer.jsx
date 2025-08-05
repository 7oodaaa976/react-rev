export default function Footer() {
  return (
    <footer className="bg-danger-subtle py-3">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-4 col-lg-3 mb-2 mb-md-0">
            <p className="mb-0 text-center text-md-start">
              ©️ By{" "}
              <span className="fs-4 text-info-emphasis fst-italic">
                Mahmoud Gamea
              </span>
            </p>
          </div>

          <div className="col-md-8 col-lg-9">
            <ul className="skills d-flex flex-wrap justify-content-center justify-content-md-end gap-3 list-unstyled mb-0">
              <li>Html</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>Bootstrap</li>
              <li>React</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
