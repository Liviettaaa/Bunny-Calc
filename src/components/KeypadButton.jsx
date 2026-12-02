import { Col, Row } from 'react-bootstrap';
import styles from './Calculator.module.scss';

const KeypadButton = ({ value, onClick }) => {
    return (
        <div className={styles.keypadButton } onClick={() => onClick(value)}>
            <Row className="d-flex flex-column justify-content-center align-items-center">
                <Col  className="d-flex justify-content-center align-items-center">
                    <span  className={styles.keypadButtonLabel}>{value}</span>
                </Col>
            </Row>
        </div>
    );
}

export default KeypadButton;