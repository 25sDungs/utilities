import { useState, useEffect } from 'react'
import './App.css'

const App = () => {
  const capAlphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const number = '0123456789';
  const symbol = '[@},%^/<&*#>+-!~{)($\\.];?';
  const unikey = 'áàảãạăắằẳẵặâấầẩẫậđéèẻẽẹêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵ';
  const capUnikey = 'ÁÀẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬĐÉÈẺẼẸÊẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÚÙỦŨỤƯỨỪỬỮỰÝỲỶỸỴ';
  const [base, setBase] = useState(['abcdefghijklmnopqrstuvwxyz', capAlphabet, number]);
  const [randomPW, setRandomPW] = useState('abcdSVWXYZ012345');
  const [stringLength, setStringLength] = useState(16);
  const [loading, setLoading] = useState();
  const [message, setMessage] = useState('');

  const copyContent = async () => {
    setLoading(true);
    const text = document.getElementById('password-copy').innerHTML;
    try {
      await navigator.clipboard.writeText(text);
      setMessage('Copied! ✓');
    } catch (err) {
      setMessage('Failed!');
    }
    finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 2000);
    }
  }

  const pwType = (name) => {
    switch (name) {
      case 'capitalize':
        if (!base.includes(capAlphabet)) {
          setBase([...base, capAlphabet]);
        }
        else {
          setBase(base.filter(i => i !== capAlphabet))
        }
        break;
      case 'number':
        if (!base.includes(number)) {
          setBase([...base, number]);
        }
        else {
          setBase(base.filter(i => i !== number))
        }
        break;
      case 'symbol':
        if (!base.includes(symbol)) {
          setBase([...base, symbol]);
        }
        else {
          setBase(base.filter(i => i !== symbol))
        }
        break;
      case 'unikey':
        if (!base.includes(unikey)) {
          setBase([...base, unikey]);
        }
        else {
          setBase(base.filter(i => i !== unikey))
        }
        break;
      default:
        break;
    }
  }

  const generatorPassword = async () => {
    setLoading(true);
    try {
      if (base.includes(capAlphabet + unikey)) {
        setBase([...base, capUnikey]);
      }
      let i = stringLength;
      let baseLength = base.length;
      let pw = '';
      while (i) {
        let a = base[Math.floor(Math.random() * baseLength)];
        pw += a.charAt(Math.floor(Math.random() * a.length));
        i--;
      }
      setRandomPW(pw);
    } catch (err) {
      console.log(err);
    }
    finally {
      setLoading(false);
      setBase(base.filter(i => i !== capUnikey))
    }
  }

  useEffect(() => {
    generatorPassword();
  }, [])

  const lengthChange = (bool) => {
    if (bool && stringLength < 32)
      setStringLength(stringLength + 1);
    else if (!bool && stringLength > 0)
      setStringLength(stringLength - 1);
  }

  return (
    <div id='password-generator'>
      <h1>Password Generator</h1>
      <div>
        <div className='square-border d-flex justify-content-around'>
          <table className='table w-75 text-center'>
            <tbody>
              <tr className='m-2'>
                <td className='pe-5'><span>Password length: </span></td>
                <td>
                  <span>
                    <span onClick={() => lengthChange(false)} className='bg-info p-1 m-1'>-</span>
                    <span className='bg-white p-1 m-1'>{stringLength}</span>
                    <span onClick={() => lengthChange(true)} className='bg-info p-1 m-1'>+</span>
                  </span>
                </td>
                {/* <input className='border h-100 d-inline-block' min='6' max='32' type="number" name="stringlength" id="stringlength"
                  value={stringLength} onChange={inputChange} /> */}
                <td>
                  <label for="stringlength">Characters</label>
                </td>
              </tr>
              <tr className='m-2'>
                <td className='pe-5'><span>Capitalize characters: </span></td>
                <td><input defaultChecked type="checkbox" name="capitalize"
                  onChange={() => pwType('capitalize')} id="pass-cap" />
                </td>
                <td>
                  <label for="capitalize"> ABC...XYZ</label>
                </td>
              </tr>
              <tr>
                <td className='pe-5'><span>Number: </span></td>
                <td>
                  <input defaultChecked type="checkbox" name="number"
                    onChange={() => pwType('number')} id="pass-number" />
                </td>
                <td>
                  <label for="number"> 0,1,2,3,4,...,9</label>
                </td>
              </tr>
              <tr>
                <td className='pe-5'>
                  <span>Symbols: </span>
                </td>
                <td>
                  <input type="checkbox" name="symbol"
                    onChange={() => pwType('symbol')} id="pass-symbol" /></td>
                <td>
                  <label for="symbol"> !, @, %, &,...</label>
                </td>
              </tr>
              <tr>
                <td className='pe-5'><span>Unikey: </span>
                </td>
                <td>
                  <input type="checkbox" name="unikey"
                    onChange={() => pwType('unikey')} id="pass-unikey" />
                </td>
                <td>
                  <label for="unikey"> á, Ằ, ồ, ỵ </label>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <button className='mt-2 bg-success' onClick={generatorPassword}>Create</button>
      </div>
      <div className="flex align-center m-2">
        <h4 className='me-3'>Password: <span id='password-copy'>{randomPW}</span></h4>
        {message ?
          <button className="bg-white ml-2" onClick={copyContent}>{message}</button>
          :
          <button className="bg-white ml-2" onClick={copyContent}>Copy!</button>
        }
      </div>
    </div>
  );
}


export default App;
