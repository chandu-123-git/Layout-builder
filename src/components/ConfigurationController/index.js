import {useContext} from 'react'
import ConfigurationContext from '../../context/ConfigurationContext'
import './index.css'

const ConfigurationController = () => {
  const {
    showContent,
    showLeftNavbar,
    showRightNavbar,
    onToggleShowContent,
    onToggleShowLeftNavbar,
    onToggleShowRightNavbar,
  } = useContext(ConfigurationContext)

  return (
    <div className="config-controller">
      <h1>Layout</h1>
      <div>
        <input
          type="checkbox"
          id="content"
          checked={showContent}
          onChange={onToggleShowContent}
        />
        <label htmlFor="content">Content</label>
      </div>
      <div>
        <input
          type="checkbox"
          id="leftNavbar"
          checked={showLeftNavbar}
          onChange={onToggleShowLeftNavbar}
        />
        <label htmlFor="leftNavbar">Left Navbar</label>
      </div>
      <div>
        <input
          type="checkbox"
          id="rightNavbar"
          checked={showRightNavbar}
          onChange={onToggleShowRightNavbar}
        />
        <label htmlFor="rightNavbar">Right Navbar</label>
      </div>
    </div>
  )
}

export default ConfigurationController
