IF EXISTS (SELECT * FROM dbo.sysobjects WHERE id = object_id(N'[dbo].[nip_Level]') AND OBJECTPROPERTY(id, N'IsUserTable') = 1)
	DROP TABLE [dbo].[nip_Level]
GO

/*
=========================================================================================================
  Module      : Level SQL File (nip_Level.sql)
  *******************************************************************************************************
  Copyright   : Copyright NIP Co.,Ltd. 2026 All Rights Reserved.
=========================================================================================================
*/

CREATE TABLE [dbo].[nip_Level] (
	[level_id] [int] IDENTITY(1,1) NOT NULL,
	[level_name] [nvarchar] (10) NOT NULL,
	[description] [nvarchar] (255) DEFAULT (N'')
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Level] WITH NOCHECK ADD 
	CONSTRAINT [PK_nip_Level] PRIMARY KEY CLUSTERED ([level_id]) ON [PRIMARY]
GO